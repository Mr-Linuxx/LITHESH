
import React, { useState, useRef, useEffect } from 'react';
import { ICONS } from '../constants';
import { Product } from '../types';
import { getThinkingAdvice, getFastResponse, analyzeMedia } from '../services/geminiService';
import { GoogleGenAI, Modality } from '@google/genai';

interface AIAssistantProps {
  products: Product[];
  onProductClick: (p: Product) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ products, onProductClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'chat' | 'voice'>('chat');
  const [useThinking, setUseThinking] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string; thinking?: boolean }[]>([
    { role: 'ai', text: 'Hi! I am NexusAssistant. I can answer fast questions, think deeply about complex queries, or analyze photos of products you like.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mediaFile, setMediaFile] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Live API States
  const [isLiveActive, setIsLiveActive] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setMediaFile(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSend = async () => {
    if (!input.trim() && !mediaFile || isLoading) return;
    
    const userText = input;
    const currentMedia = mediaFile;
    setInput('');
    setMediaFile(null);
    setMessages(prev => [...prev, { role: 'user', text: userText || 'Analyzed an image' }]);
    setIsLoading(true);

    try {
      let response = '';
      if (currentMedia) {
        response = await analyzeMedia(currentMedia, 'image/png', userText || "What is in this image?");
      } else if (useThinking) {
        const productSummary = products.map(p => `${p.name} ($${p.price})`).join(', ');
        response = await getThinkingAdvice(userText, productSummary);
      } else {
        response = await getFastResponse(userText);
      }
      setMessages(prev => [...prev, { role: 'ai', text: response, thinking: useThinking }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: "Sorry, I had trouble processing that request." }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Live API Implementation
  const startLiveConversation = async () => {
    setIsLiveActive(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Manual Implementation of decode/encode as per guidelines
    const decode = (base64: string) => {
      const binaryString = atob(base64);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
      return bytes;
    };
    const encode = (bytes: Uint8Array) => {
      let binary = '';
      for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
      return btoa(binary);
    };
    const decodeAudioData = async (data: Uint8Array, ctx: AudioContext) => {
      const dataInt16 = new Int16Array(data.buffer);
      const buffer = ctx.createBuffer(1, dataInt16.length, 24000);
      const channelData = buffer.getChannelData(0);
      for (let i = 0; i < dataInt16.length; i++) channelData[i] = dataInt16[i] / 32768.0;
      return buffer;
    };

    const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
    const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    let nextStartTime = 0;

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    
    const sessionPromise = ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-12-2025',
      callbacks: {
        onopen: () => {
          const source = inputCtx.createMediaStreamSource(stream);
          const processor = inputCtx.createScriptProcessor(4096, 1, 1);
          processor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const int16 = new Int16Array(inputData.length);
            for (let i = 0; i < inputData.length; i++) int16[i] = inputData[i] * 32768;
            sessionPromise.then(s => s.sendRealtimeInput({
              media: { data: encode(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' }
            }));
          };
          source.connect(processor);
          processor.connect(inputCtx.destination);
        },
        onmessage: async (msg) => {
          const b64 = msg.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
          if (b64) {
            nextStartTime = Math.max(nextStartTime, outputCtx.currentTime);
            const buf = await decodeAudioData(decode(b64), outputCtx);
            const src = outputCtx.createBufferSource();
            src.buffer = buf;
            src.connect(outputCtx.destination);
            src.start(nextStartTime);
            nextStartTime += buf.duration;
          }
        },
        onclose: () => setIsLiveActive(false)
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
        systemInstruction: "You are the Nexus Voice Assistant. Help the user shop in real-time."
      }
    });

    sessionRef.current = sessionPromise;
  };

  const stopLiveConversation = () => {
    sessionRef.current?.then((s: any) => s.close());
    setIsLiveActive(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {isOpen ? (
        <div className="bg-white w-80 sm:w-96 h-[34rem] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 animate-slideUp">
          <div className="bg-slate-900 text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="bg-orange-500 p-1.5 rounded-lg shadow-sm">
                <ICONS.Sparkles />
              </div>
              <span className="font-bold">NexusAssistant</span>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => setMode(mode === 'chat' ? 'voice' : 'chat')}
                className={`text-xs px-2 py-1 rounded border ${mode === 'voice' ? 'bg-orange-500 border-orange-500' : 'border-slate-600'}`}
              >
                {mode === 'voice' ? 'Voice On' : 'Chat'}
              </button>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">✕</button>
            </div>
          </div>

          <div className="bg-slate-100 px-4 py-2 border-b flex justify-between items-center text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-600">Complex Reasoning:</span>
              <button 
                onClick={() => setUseThinking(!useThinking)}
                className={`px-3 py-1 rounded-full transition-all ${useThinking ? 'bg-purple-600 text-white shadow-inner' : 'bg-slate-300 text-slate-600'}`}
              >
                {useThinking ? 'Thinking ON' : 'Off'}
              </button>
            </div>
            <span className="text-slate-400 italic">{useThinking ? 'Slow & Deep' : 'Flash Lite Fast'}</span>
          </div>

          <div 
            ref={scrollRef}
            className="flex-grow p-4 overflow-y-auto space-y-4 bg-white"
          >
            {mode === 'chat' ? (
              <>
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                      m.role === 'user' 
                        ? 'bg-slate-900 text-white rounded-tr-none shadow-md' 
                        : 'bg-slate-100 text-slate-800 shadow-sm border rounded-tl-none'
                    }`}>
                      {m.thinking && m.role === 'ai' && (
                        <div className="text-[10px] font-bold text-purple-600 uppercase mb-1 tracking-tighter flex items-center gap-1">
                          <div className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-ping" />
                          Advanced Reasoning Result
                        </div>
                      )}
                      {m.text}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-100 p-3 rounded-2xl shadow-sm border animate-pulse flex gap-1">
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-6">
                <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 ${isLiveActive ? 'bg-orange-500 shadow-[0_0_50px_rgba(249,115,22,0.5)] scale-110' : 'bg-slate-200'}`}>
                  {isLiveActive ? (
                    <div className="flex gap-1">
                       <div className="w-2 h-8 bg-white rounded-full animate-[bounce_1s_infinite_0ms]" />
                       <div className="w-2 h-12 bg-white rounded-full animate-[bounce_1s_infinite_200ms]" />
                       <div className="w-2 h-8 bg-white rounded-full animate-[bounce_1s_infinite_400ms]" />
                    </div>
                  ) : (
                    <div className="text-4xl">🎙️</div>
                  )}
                </div>
                <div>
                   <h3 className="text-xl font-bold text-slate-800">{isLiveActive ? 'Listening...' : 'Ready for Voice'}</h3>
                   <p className="text-sm text-slate-500 mt-2">Speak naturally with NexusAssistant using Gemini 2.5 Native Audio.</p>
                </div>
                <button 
                  onClick={isLiveActive ? stopLiveConversation : startLiveConversation}
                  className={`px-8 py-3 rounded-full font-bold text-white transition-all ${isLiveActive ? 'bg-red-500 hover:bg-red-600' : 'bg-slate-900 hover:bg-slate-800'}`}
                >
                  {isLiveActive ? 'End Conversation' : 'Start Talking'}
                </button>
              </div>
            )}
          </div>

          {mode === 'chat' && (
            <div className="p-4 bg-white border-t space-y-3">
              {mediaFile && (
                <div className="relative w-16 h-16 rounded-lg overflow-hidden border">
                  <img src={mediaFile} className="w-full h-full object-cover" />
                  <button onClick={() => setMediaFile(null)} className="absolute top-0 right-0 bg-red-500 text-white text-[10px] p-0.5">✕</button>
                </div>
              )}
              <div className="flex gap-2">
                <label className="cursor-pointer bg-slate-100 p-2 rounded-full hover:bg-slate-200 transition-colors">
                  <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*" />
                  📸
                </label>
                <input 
                  type="text" 
                  placeholder={useThinking ? "Ask a complex question..." : "Ask me anything..."}
                  className={`flex-grow px-4 py-2 rounded-full outline-none text-sm transition-all ${useThinking ? 'bg-purple-50 ring-1 ring-purple-200' : 'bg-slate-100 ring-1 ring-slate-200'}`}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className={`text-white p-2 rounded-full disabled:opacity-50 transition-colors ${useThinking ? 'bg-purple-600' : 'bg-orange-500'}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-slate-900 text-white p-4 rounded-full shadow-2xl hover:bg-slate-800 hover:scale-110 transition-all flex items-center gap-3 group relative overflow-hidden"
        >
          <div className="text-orange-400 group-hover:rotate-12 transition-transform relative z-10">
            <ICONS.Sparkles />
          </div>
          <span className="font-bold pr-2 relative z-10">Nexus Assistant</span>
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-purple-500/20 animate-pulse" />
        </button>
      )}
    </div>
  );
};

export default AIAssistant;


import React, { useState } from 'react';
import { ICONS } from '../constants';
import { generateProductVideo, generateImage, editImage } from '../services/geminiService';

const NexusStudios: React.FC = () => {
  const [activeTool, setActiveTool] = useState<'video' | 'generate' | 'edit'>('video');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [isPortrait, setIsPortrait] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setUploadedFile(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleRun = async () => {
    setLoading(true);
    setResult(null);
    try {
      if (activeTool === 'video') {
        if (!uploadedFile) { alert("Please upload a photo first!"); return; }
        const url = await generateProductVideo(uploadedFile, prompt, isPortrait);
        setResult(url);
      } else if (activeTool === 'generate') {
        const url = await generateImage(prompt, imageSize);
        setResult(url);
      } else if (activeTool === 'edit') {
        if (!uploadedFile) { alert("Please upload a photo first!"); return; }
        const url = await editImage(uploadedFile, prompt);
        setResult(url);
      }
    } catch (err) {
      alert("AI generation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto animate-fadeIn">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2 flex items-center gap-3">
            <span className="text-orange-500"><ICONS.Sparkles /></span> Nexus Studios
          </h1>
          <p className="text-slate-500">Create high-quality marketing assets using cutting-edge Gemini models.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex flex-col gap-6">
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {(['video', 'generate', 'edit'] as const).map(tool => (
              <button
                key={tool}
                onClick={() => { setActiveTool(tool); setResult(null); }}
                className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${
                  activeTool === tool ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {tool.charAt(0).toUpperCase() + tool.slice(1)}
              </button>
            ))}
          </div>

          {(activeTool === 'video' || activeTool === 'edit') && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Source Photo</label>
              <div className="relative h-48 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center bg-slate-50 overflow-hidden">
                {uploadedFile ? (
                  <img src={uploadedFile} className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-4">
                    <p className="text-xs text-slate-400 mb-2">Drag & drop or click to upload</p>
                    <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileUpload} accept="image/*" />
                    <button className="text-sm text-blue-500 font-bold">Browse Files</button>
                  </div>
                )}
                {uploadedFile && (
                  <button onClick={() => setUploadedFile(null)} className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full text-xs">✕</button>
                )}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">AI Prompt</label>
            <textarea
              className="w-full h-32 p-4 rounded-xl border bg-slate-50 focus:ring-2 focus:ring-orange-500 outline-none text-sm"
              placeholder={activeTool === 'video' ? "Describe how the product should move..." : "Enter detailed description..."}
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
            />
          </div>

          {activeTool === 'generate' && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Resolution</label>
              <div className="flex gap-2">
                {(['1K', '2K', '4K'] as const).map(size => (
                  <button
                    key={size}
                    onClick={() => setImageSize(size)}
                    className={`flex-1 py-2 rounded-lg border font-bold text-xs transition-all ${
                      imageSize === size ? 'bg-slate-900 text-white' : 'hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTool === 'video' && (
            <div className="flex items-center gap-2">
              <input type="checkbox" id="portrait" checked={isPortrait} onChange={e => setIsPortrait(e.target.checked)} />
              <label htmlFor="portrait" className="text-sm text-slate-700">Portrait Mode (9:16)</label>
            </div>
          )}

          <button
            onClick={handleRun}
            disabled={loading}
            className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-lg disabled:opacity-50 transition-all flex items-center justify-center gap-2"
          >
            {loading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : <ICONS.Sparkles />}
            {loading ? 'Processing Assets...' : `Generate ${activeTool.charAt(0).toUpperCase() + activeTool.slice(1)}`}
          </button>
        </div>

        <div className="lg:col-span-2 bg-slate-100 rounded-2xl border flex items-center justify-center p-8 relative overflow-hidden min-h-[500px]">
          {result ? (
            activeTool === 'video' ? (
              <video src={result} controls autoPlay loop className="max-w-full max-h-full rounded-lg shadow-2xl" />
            ) : (
              <img src={result} className="max-w-full max-h-full rounded-lg shadow-2xl" />
            )
          ) : (
            <div className="text-center text-slate-400">
              <div className="text-6xl mb-4">🎨</div>
              <h3 className="text-xl font-bold">Output Preview</h3>
              <p>Configure your tools and click generate to see results here.</p>
            </div>
          )}
          
          {loading && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center z-20">
              <div className="text-center">
                <div className="animate-bounce mb-4 text-4xl">🚀</div>
                <h3 className="text-lg font-bold text-slate-800">Gemini is Thinking...</h3>
                <p className="text-sm text-slate-500">Creating your masterpiece. This may take a minute.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NexusStudios;

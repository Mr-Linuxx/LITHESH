
import React, { useState, useEffect } from 'react';
import { ICONS } from '../constants';
import { searchNearbyStores } from '../services/geminiService';

const NexusMaps: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{text: string, links: any[]} | null>(null);
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => console.log("Location denied")
    );
  }, []);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const data = await searchNearbyStores(query, location?.lat, location?.lng);
      setResults(data);
    } catch (err) {
      alert("Search failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-xl border border-slate-100">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center justify-center gap-3">
          <span className="text-blue-500"><ICONS.Pin /></span> Local Nexus
        </h1>
        <p className="text-slate-500">Find physical stores and pickup points near you using Gemini Maps Grounding.</p>
      </div>

      <div className="flex gap-2 mb-8">
        <input
          type="text"
          className="flex-grow p-4 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="What are you looking for? (e.g., Electronics repair, Luxury boutiques)"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="px-8 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl disabled:opacity-50"
        >
          {loading ? 'Locating...' : 'Find Nearby'}
        </button>
      </div>

      {results && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-50 rounded-xl border-l-4 border-blue-500">
            <h3 className="font-bold text-slate-900 mb-2">Nexus AI Recommendation</h3>
            <p className="text-slate-700 leading-relaxed whitespace-pre-line">{results.text}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.links.map((link, i) => (
              <a
                key={i}
                href={link.uri}
                target="_blank"
                rel="noreferrer"
                className="p-4 bg-white border rounded-xl hover:shadow-md transition-all flex items-center justify-between group"
              >
                <div>
                  <h4 className="font-bold text-slate-900 group-hover:text-blue-600">{link.title}</h4>
                  <p className="text-xs text-slate-500">View on Google Maps</p>
                </div>
                <div className="text-blue-500"><ICONS.Pin /></div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default NexusMaps;

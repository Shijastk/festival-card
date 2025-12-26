
import React, { useState, useEffect, useRef } from 'react';
import { ParticipantData, ArtCategory } from './types';
import { generateArtMotto } from './services/geminiService';
import CardPreview, { CardPreviewHandle } from './components/CardPreview';

const App: React.FC = () => {
  const [name, setName] = useState('');
  const [motto, setMotto] = useState('Where Imagination Meets Reality');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const cardRef = useRef<CardPreviewHandle>(null);

  // Hardcoded category since discipline selection is removed
  const category = ArtCategory.GENERAL;

  // Auto-generate motto when name changes (debounced)
  useEffect(() => {
    if (!name || name.trim().length < 2) return;

    const timer = setTimeout(async () => {
      setIsGenerating(true);
      const newMotto = await generateArtMotto(name, category);
      setMotto(newMotto);
      setIsGenerating(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [name]);

  const handleDownload = async () => {
    if (!name.trim()) {
      alert("Please enter your name to generate your card.");
      return;
    }

    setIsDownloading(true);
    try {
      const canvas = await cardRef.current?.getCanvas();
      if (!canvas) throw new Error("Canvas not ready");

      const link = document.createElement('a');
      link.download = `Intentia_Card_${name.replace(/\s+/g, '_')}.png`;
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();
    } catch (err) {
      console.error(err);
      alert("Failed to download image. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#030014] text-white selection:bg-purple-500/30 font-sans">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-600/10 rounded-full blur-[160px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-pink-600/10 rounded-full blur-[160px] animate-pulse" style={{ animationDelay: '3s' }} />
      </div>

      <header className="py-10 px-6 flex justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center font-black text-3xl shadow-2xl shadow-purple-500/30">
            I
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-black tracking-widest uppercase">Intentia Arts</h1>
            <p className="text-[10px] text-white/40 tracking-[0.5em] font-bold uppercase">Festival 2025</p>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-6 py-4 max-w-4xl">
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter leading-[0.9]">
            Download Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400">Festival Card.</span>
          </h2>
          <p className="text-white/40 text-sm md:text-base font-medium max-w-md uppercase tracking-widest">
            Enter your name to generate your official Instagram post.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center justify-center">

          {/* Main Controls Section */}
          <div className="w-full max-w-md space-y-10">
            <div className="space-y-4">
              <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] ml-1">Participant Name</label>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-20 group-focus-within:opacity-50 transition duration-500"></div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Type your name here..."
                  className="relative w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-6 focus:outline-none focus:border-white/20 transition-all text-2xl font-black placeholder:text-white/10 text-center"
                />
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleDownload}
                disabled={!name.trim() || isDownloading}
                className="w-full group relative flex items-center justify-center gap-4 bg-white text-black font-black py-7 rounded-2xl transition-all hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-20 disabled:cursor-not-allowed text-base tracking-[0.2em] uppercase shadow-2xl shadow-white/5"
              >
                {isDownloading ? (
                  <span className="flex items-center gap-3">
                    <svg className="animate-spin h-6 w-6 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Processing
                  </span>
                ) : (
                  <>
                    Download Card
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 transition-transform group-hover:translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </>
                )}
              </button>
              <div className="flex justify-center gap-4 text-[9px] text-white/20 font-black tracking-widest uppercase">
                <span>1080x1350 PX</span>
                <span>•</span>
                <span>PNG FORMAT</span>
              </div>
            </div>
          </div>

          {/* Minimal Preview Card */}
          <div className="w-full max-w-sm relative">
            <div className="mb-4 flex items-center justify-between px-2">
              <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em]">Live Canvas Preview</span>
              {isGenerating && (
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-ping" />
                  <span className="text-[9px] text-purple-400 font-black uppercase tracking-widest">Generating Motto...</span>
                </div>
              )}
            </div>
            <div className="relative">
              <CardPreview
                ref={cardRef}
                data={{ name, category, motto }}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="py-12 px-6 text-center">
        <div className="text-white/10 text-[10px] font-black tracking-[0.6em] uppercase">
          Official Intentia Participation System • 2025
        </div>
      </footer>
    </div>
  );
};

export default App;


import React, { useState, useEffect } from 'react';
import { Cpu, Film, Sparkles, Loader2 } from 'lucide-react';

interface LoadingScreenProps {
  status: 'prompting' | 'generating';
  progress?: number;
  detailedPrompt?: string;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ status, progress = 0, detailedPrompt }) => {
  const [messageIndex, setMessageIndex] = useState(0);
  
  const messages = [
    "Analyzing culinary movements...",
    "Modeling robotic limb physics...",
    "Applying high-definition textures...",
    "Optimizing lighting shaders...",
    "Rendering cinematic motion blur...",
    "Polishing metal reflections...",
    "Finalizing frame consistency..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center space-y-6">
      <div className="relative">
        <div className="absolute inset-0 bg-orange-500 blur-3xl opacity-20 animate-pulse"></div>
        {status === 'prompting' ? (
          <Sparkles className="w-16 h-16 text-orange-500 animate-bounce" />
        ) : (
          <Film className="w-16 h-16 text-orange-500 animate-pulse" />
        )}
      </div>

      <div className="space-y-2 z-10">
        <h3 className="text-xl font-bold text-white uppercase tracking-widest">
          {status === 'prompting' ? 'Refining Cinematic Concept' : 'Rendering Future Scene'}
        </h3>
        <p className="text-orange-400 font-medium text-sm animate-pulse">
          {messages[messageIndex]}
        </p>
      </div>

      {status === 'generating' && (
        <div className="w-full max-w-xs space-y-2">
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-orange-500 transition-all duration-1000 ease-linear shadow-[0_0_10px_rgba(249,115,22,0.5)]" 
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[10px] text-gray-500 uppercase tracking-tighter">
            AI Rendering Progress: {progress}%
          </p>
        </div>
      )}

      {detailedPrompt && (
        <div className="max-w-sm mt-4 p-4 bg-white/5 border border-white/10 rounded-xl overflow-hidden">
          <div className="flex items-center gap-2 mb-2 text-xs text-gray-500 uppercase tracking-widest font-semibold">
            <Cpu className="w-3 h-3" />
            AI Logic Branch
          </div>
          <p className="text-xs text-gray-400 italic line-clamp-3 leading-relaxed">
            "{detailedPrompt}"
          </p>
        </div>
      )}

      <div className="flex items-center gap-2 text-gray-600">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span className="text-[10px] uppercase font-bold tracking-widest">Processing Veo 3.1 Neural Network</span>
      </div>
    </div>
  );
};

export default LoadingScreen;

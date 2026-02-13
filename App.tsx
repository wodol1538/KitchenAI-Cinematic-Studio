
import React, { useState, useEffect, useCallback } from 'react';
import { Play, Sparkles, ChefHat, Layout, Video, Download, RefreshCw, AlertCircle, Info } from 'lucide-react';
import { GenerationSettings, VideoState } from './types';
import { generateDetailedPrompt, startVideoGeneration, pollOperation, fetchVideoBlob } from './services/gemini';
import Header from './components/Header';
import ConfigPanel from './components/ConfigPanel';
import LoadingScreen from './components/LoadingScreen';
import VideoPlayer from './components/VideoPlayer';

// Fix: Use the required AIStudio interface name and ensure modifiers match the environment's global declaration.
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    readonly aistudio: AIStudio;
  }
}

const App: React.FC = () => {
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [settings, setSettings] = useState<GenerationSettings>({
    task: "Slicing fresh vegetables and preparing a stir-fry with high-precision robotic arms",
    style: "cinematic",
    lighting: "studio",
    resolution: "1080p",
    aspectRatio: "16:9"
  });

  const [state, setState] = useState<VideoState>({
    status: 'idle'
  });

  useEffect(() => {
    const checkKey = async () => {
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasKey(selected);
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    await window.aistudio.openSelectKey();
    setHasKey(true); // Assume success as per instructions
  };

  const handleGenerate = async () => {
    if (!hasKey) {
      await handleSelectKey();
    }

    try {
      setState(prev => ({ ...prev, status: 'prompting', error: undefined }));
      
      // 1. Generate refined prompt using Gemini Pro
      const detailedPrompt = await generateDetailedPrompt(settings);
      setState(prev => ({ ...prev, status: 'generating', detailedPrompt }));

      // 2. Start Veo generation
      let operation = await startVideoGeneration(detailedPrompt, settings);
      
      // 3. Polling
      let attempts = 0;
      while (!operation.done) {
        attempts++;
        setState(prev => ({ ...prev, progress: Math.min(attempts * 5, 95) }));
        await new Promise(resolve => setTimeout(resolve, 10000));
        
        try {
          operation = await pollOperation(operation);
        } catch (pollError: any) {
          if (pollError.message?.includes("Requested entity was not found")) {
            setHasKey(false);
            throw new Error("API key expired or invalid. Please select again.");
          }
          throw pollError;
        }
      }

      // 4. Handle Result
      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const videoUrl = await fetchVideoBlob(downloadLink);
        setState({ status: 'completed', videoUrl, detailedPrompt });
      } else {
        throw new Error("Video generation failed to return a valid URI.");
      }

    } catch (err: any) {
      console.error(err);
      setState({ status: 'error', error: err.message || "An unexpected error occurred." });
    }
  };

  if (hasKey === null) return null;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 selection:bg-orange-500/30">
      <Header onSelectKey={handleSelectKey} isKeySelected={!!hasKey} />

      <main className="container mx-auto px-4 py-8 lg:py-12 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Settings Section */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <ChefHat className="text-orange-500 w-6 h-6" />
                <h2 className="text-xl font-semibold tracking-tight">Project Configuration</h2>
              </div>
              
              <ConfigPanel 
                settings={settings} 
                setSettings={setSettings} 
                disabled={state.status !== 'idle' && state.status !== 'completed' && state.status !== 'error'}
              />

              <button
                onClick={handleGenerate}
                disabled={state.status === 'generating' || state.status === 'prompting'}
                className={`w-full mt-8 py-4 px-6 rounded-xl flex items-center justify-center gap-3 font-semibold transition-all ${
                  state.status === 'generating' || state.status === 'prompting'
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white shadow-lg shadow-orange-900/20 transform hover:-translate-y-0.5 active:translate-y-0'
                }`}
              >
                {state.status === 'generating' || state.status === 'prompting' ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Synthesizing Scene...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate Masterpiece
                  </>
                )}
              </button>

              <div className="mt-4 flex items-start gap-2 p-3 bg-blue-500/5 border border-blue-500/10 rounded-lg">
                <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <p className="text-xs text-blue-300/80 leading-relaxed">
                  Video generation usually takes 1-2 minutes. We use Gemini 3 Pro to refine your prompt for maximum realism.
                </p>
              </div>
            </div>
          </div>

          {/* Visualization Section */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative aspect-video bg-[#141414] border border-white/5 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center">
              {state.status === 'idle' && (
                <div className="text-center p-8 space-y-4">
                  <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/10">
                    <Video className="w-10 h-10 text-gray-500" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-400">Ready to Generate</h3>
                  <p className="text-sm text-gray-500 max-w-xs mx-auto">
                    Configure your kitchen automation scene and click generate to create your YouTube-ready video.
                  </p>
                </div>
              )}

              {(state.status === 'prompting' || state.status === 'generating') && (
                <LoadingScreen 
                  status={state.status} 
                  progress={state.progress} 
                  detailedPrompt={state.detailedPrompt}
                />
              )}

              {state.status === 'completed' && state.videoUrl && (
                <VideoPlayer url={state.videoUrl} />
              )}

              {state.status === 'error' && (
                <div className="p-8 text-center space-y-4">
                  <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
                  <h3 className="text-lg font-semibold text-red-400">Generation Error</h3>
                  <p className="text-sm text-gray-400 max-sm">{state.error}</p>
                  <button 
                    onClick={() => setState({ status: 'idle' })}
                    className="px-6 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>

            {state.status === 'completed' && (
              <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">Generation Success</h3>
                    <p className="text-sm text-gray-400">Your high-definition automation scene is ready.</p>
                  </div>
                  <a 
                    href={state.videoUrl} 
                    download="KitchenAutomation.mp4"
                    className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-500 rounded-lg text-sm font-medium transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download MP4
                  </a>
                </div>
                <div className="p-4 bg-black/40 border border-white/5 rounded-xl">
                  <p className="text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Cinematic Prompt Used</p>
                  <p className="text-sm text-gray-300 italic">"{state.detailedPrompt}"</p>
                </div>
              </div>
            )}
          </div>

        </div>
      </main>
      
      <footer className="mt-auto py-8 border-t border-white/5">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs text-gray-600">
            Powered by Gemini 3 Pro & Veo 3.1 Fast | © 2024 KitchenAI Cinematic Studio
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;

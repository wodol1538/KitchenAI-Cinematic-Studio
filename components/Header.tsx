
import React from 'react';
import { ChefHat, Key, ShieldCheck, ExternalLink } from 'lucide-react';

interface HeaderProps {
  onSelectKey: () => void;
  isKeySelected: boolean;
}

const Header: React.FC<HeaderProps> = ({ onSelectKey, isKeySelected }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5 py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-600/20">
            <ChefHat className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white leading-none">KitchenAI</h1>
            <p className="text-[10px] text-orange-500 font-medium uppercase tracking-widest mt-1">Cinematic Studio</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="https://ai.google.dev/gemini-api/docs/billing" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1.5 text-xs text-gray-500 hover:text-white transition-colors"
          >
            Billing Docs
            <ExternalLink className="w-3 h-3" />
          </a>
          
          <button
            onClick={onSelectKey}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              isKeySelected 
                ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                : 'bg-white text-black hover:bg-gray-200 shadow-lg'
            }`}
          >
            {isKeySelected ? (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span className="hidden sm:inline">Active API Access</span>
                <span className="sm:hidden">Active</span>
              </>
            ) : (
              <>
                <Key className="w-4 h-4" />
                Select Cloud API Key
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

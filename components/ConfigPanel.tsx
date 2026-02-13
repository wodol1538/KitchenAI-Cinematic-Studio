
import React from 'react';
import { GenerationSettings } from '../types';
import { MessageSquare, Image, Sun, Monitor, Expand } from 'lucide-react';

interface ConfigPanelProps {
  settings: GenerationSettings;
  setSettings: (s: GenerationSettings) => void;
  disabled: boolean;
}

const ConfigPanel: React.FC<ConfigPanelProps> = ({ settings, setSettings, disabled }) => {
  const handleChange = (key: keyof GenerationSettings, value: string) => {
    setSettings({ ...settings, [key]: value });
  };

  return (
    <div className={`space-y-6 ${disabled ? 'opacity-50 pointer-events-none' : ''}`}>
      {/* Task Description */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
          <MessageSquare className="w-4 h-4" />
          Scene Description
        </label>
        <textarea
          value={settings.task}
          onChange={(e) => handleChange('task', e.target.value)}
          className="w-full h-28 bg-black/40 border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all resize-none"
          placeholder="Describe the automated kitchen work..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Style */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
            <Image className="w-4 h-4" />
            Visual Style
          </label>
          <select
            value={settings.style}
            onChange={(e) => handleChange('style', e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-orange-500"
          >
            <option value="cinematic">Cinematic</option>
            <option value="documentary">Documentary</option>
            <option value="minimalist">Minimalist</option>
            <option value="cyberpunk">Cyberpunk</option>
          </select>
        </div>

        {/* Lighting */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
            <Sun className="w-4 h-4" />
            Lighting
          </label>
          <select
            value={settings.lighting}
            onChange={(e) => handleChange('lighting', e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-orange-500"
          >
            <option value="studio">Pro Studio</option>
            <option value="natural">Natural Daylight</option>
            <option value="neon">Neon High-Tech</option>
            <option value="warm">Warm Ambience</option>
          </select>
        </div>

        {/* Resolution */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
            <Monitor className="w-4 h-4" />
            Resolution
          </label>
          <select
            value={settings.resolution}
            onChange={(e) => handleChange('resolution', e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-orange-500"
          >
            <option value="1080p">1080p (Full HD)</option>
            <option value="720p">720p (HD)</option>
          </select>
        </div>

        {/* Aspect Ratio */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
            <Expand className="w-4 h-4" />
            Aspect Ratio
          </label>
          <select
            value={settings.aspectRatio}
            onChange={(e) => handleChange('aspectRatio', e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-orange-500"
          >
            <option value="16:9">16:9 (YouTube)</option>
            <option value="9:16">9:16 (Shorts/TikTok)</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ConfigPanel;

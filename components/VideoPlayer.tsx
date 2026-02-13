
import React from 'react';

interface VideoPlayerProps {
  url: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ url }) => {
  return (
    <div className="w-full h-full bg-black relative flex items-center justify-center">
      <video
        src={url}
        controls
        autoPlay
        loop
        className="max-w-full max-h-full object-contain shadow-2xl"
      >
        Your browser does not support the video tag.
      </video>
      <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full border border-white/10">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-white">4K Simulation Output</span>
      </div>
    </div>
  );
};

export default VideoPlayer;

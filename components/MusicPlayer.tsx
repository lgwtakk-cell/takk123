
import React from 'react';

interface MusicPlayerProps {
  audioUrl: string;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ audioUrl }) => {
  return (
    <div className="w-full mt-8 p-4 bg-[#f1eddb] border border-amber-200 rounded shadow-inner">
      <audio controls className="w-full accent-[#4a3728]">
        <source src={audioUrl} />
        Your browser does not support the audio element.
      </audio>
    </div>
  );
};

export default MusicPlayer;

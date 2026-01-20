
import React, { useRef } from 'react';

interface AudioUploaderProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
}

const AudioUploader: React.FC<AudioUploaderProps> = ({ onFileSelect, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-amber-300 rounded-lg bg-white/50 backdrop-blur-sm transition-all hover:bg-amber-50/50">
      <div className="mb-6 text-[#8b4513]">
        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18V5l12-2v13"></path>
          <circle cx="6" cy="18" r="3"></circle>
          <circle cx="18" cy="16" r="3"></circle>
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-[#4a3728] mb-2">开始您的鉴赏之旅</h2>
      <p className="text-[#6b5847] mb-8 text-center max-w-md">
        上传一段古典音乐录音，揭示其内在的艺术奥秘与历史意义。
      </p>
      
      <input 
        type="file" 
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="audio/*"
        className="hidden"
      />
      
      <button 
        onClick={triggerUpload}
        disabled={isLoading}
        className="px-8 py-3 bg-[#4a3728] text-[#fdfcf0] rounded-sm hover:bg-[#5d4634] transition-colors shadow-lg disabled:opacity-50 flex items-center gap-2 tracking-wider text-sm font-bold"
      >
        {isLoading ? (
          <>
            <div className="animate-spin h-4 w-4 border-2 border-[#fdfcf0] border-t-transparent rounded-full"></div>
            正在深度解析...
          </>
        ) : (
          '上传曲谱音频'
        )}
      </button>
      
      <p className="mt-4 text-xs text-[#9c8b7c] uppercase tracking-widest">支持 MP3, WAV, AAC 格式</p>
    </div>
  );
};

export default AudioUploader;

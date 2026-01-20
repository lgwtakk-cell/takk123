
import React, { useState } from 'react';

const Header: React.FC = () => {
  const [showGuide, setShowGuide] = useState(false);

  return (
    <header className="py-10 md:py-16 text-center border-b border-amber-200 bg-[#fffef5] shadow-sm relative">
      <div className="max-w-4xl mx-auto px-4">
        <button 
          onClick={() => setShowGuide(true)}
          className="absolute top-4 right-4 text-[#8b4513] border border-amber-200 px-3 py-1 text-xs rounded-full hover:bg-amber-50 transition-colors"
        >
          使用指南
        </button>

        <h1 className="text-4xl md:text-6xl text-[#4a3728] mb-4 tracking-tight font-bold">
          古典乐鉴赏家
        </h1>
        <div className="w-24 h-1 bg-[#d4af37] mx-auto mb-6"></div>
        <p className="text-lg md:text-xl italic text-[#6b5847] serif-font">
          “当人工智能遇见音乐艺术”
        </p>
      </div>

      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-[#fdfcf0] p-8 max-w-md w-full border-t-4 border-[#d4af37] shadow-2xl relative">
            <button onClick={() => setShowGuide(false)} className="absolute top-2 right-4 text-2xl text-[#8b4513]">&times;</button>
            <h3 className="text-2xl font-bold text-[#4a3728] mb-6 border-b border-amber-100 pb-2">如何开始鉴赏？</h3>
            <ul className="space-y-4 text-left text-[#6b5847]">
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-6 h-6 bg-[#4a3728] text-white rounded-full flex items-center justify-center text-xs">1</span>
                <p>准备一段古典音乐的音频文件（支持 MP3/WAV/AAC）。</p>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-6 h-6 bg-[#4a3728] text-white rounded-full flex items-center justify-center text-xs">2</span>
                <p>点击首页的“上传曲谱音频”按钮选择文件。</p>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-6 h-6 bg-[#4a3728] text-white rounded-full flex items-center justify-center text-xs">3</span>
                <p>静候 AI 阅谱。系统将为您分析作曲家风格、乐器编制并撰写乐评。</p>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-6 h-6 bg-[#4a3728] text-white rounded-full flex items-center justify-center text-xs">4</span>
                <p>点击“分享结果”即可将这份专业的音乐分析发送给您的好友。</p>
              </li>
            </ul>
            <button 
              onClick={() => setShowGuide(false)}
              className="mt-8 w-full py-3 bg-[#4a3728] text-white font-bold tracking-widest uppercase text-sm"
            >
              朕知道了
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

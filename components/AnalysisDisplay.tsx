
import React, { useState } from 'react';
import { MusicAnalysis } from '../types';

interface AnalysisDisplayProps {
  analysis: MusicAnalysis;
}

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis }) => {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    const shareText = `【古典乐鉴赏报告】\n\n作品风格：${analysis.composer}\n时期：${analysis.era}\n体裁：${analysis.genre}\n速度：${analysis.tempo}\n\n【乐评鉴赏】\n${analysis.appreciation}\n\n—— 由“古典乐鉴赏家”AI 深度解析`;
    navigator.clipboard.writeText(shareText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownload = () => {
    const content = `古典乐鉴赏报告\n\n作曲家/风格：${analysis.composer}\n时期：${analysis.era}\n体裁：${analysis.genre}\n速度：${analysis.tempo}\n乐器：${analysis.instrumentation?.join(', ')}\n\n【历史背景】\n${analysis.historicalContext}\n\n【乐评鉴赏】\n${analysis.appreciation}\n\n报告日期：${new Date().toLocaleDateString()}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${analysis.composer || '音乐'}_鉴赏报告.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mt-12 bg-white shadow-2xl border-t-8 border-[#4a3728] relative overflow-hidden">
      {/* 装饰性背景 */}
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
        </svg>
      </div>

      <div className="p-8 md:p-12 max-w-3xl mx-auto">
        {/* 操作栏 */}
        <div className="flex justify-end gap-3 mb-8 no-print">
          <button 
            onClick={handleShare}
            className="px-4 py-2 border border-amber-200 text-[#8b4513] text-xs font-bold uppercase tracking-widest hover:bg-amber-50 transition-all flex items-center gap-2"
          >
            {copied ? '已复制到剪贴板' : '分享结果'}
          </button>
          <button 
            onClick={handleDownload}
            className="px-4 py-2 bg-[#4a3728] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#5d4634] transition-all flex items-center gap-2 shadow-md"
          >
            下载鉴赏报告
          </button>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl text-[#2c1810] mb-3 font-bold">{analysis.composer}</h2>
          <div className="flex justify-center items-center gap-4 text-[#8b4513] tracking-widest text-sm font-medium">
            <span>{analysis.era}</span>
            <span className="h-1 w-1 bg-[#d4af37] rounded-full"></span>
            <span>{analysis.genre}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
          <section>
            <h3 className="text-sm font-bold text-[#8b4513] tracking-[0.2em] border-b border-amber-100 mb-5 pb-2 uppercase">
              技术档案 / Profile
            </h3>
            <ul className="space-y-4">
              <li className="flex justify-between items-end border-b border-dotted border-amber-100 pb-1">
                <span className="text-[#6b5847] text-sm italic">Tempo 速度</span>
                <span className="font-semibold text-[#2c1810]">{analysis.tempo}</span>
              </li>
              <li className="space-y-2">
                <span className="text-[#6b5847] text-sm italic">Instrumentation 乐器编制</span>
                <div className="flex flex-wrap gap-2">
                  {analysis.instrumentation?.map((item, idx) => (
                    <span key={idx} className="bg-[#fdfcf0] text-[#4a3728] text-[10px] px-2 py-1 border border-amber-200 rounded-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </li>
              <li className="space-y-2">
                <span className="text-[#6b5847] text-sm italic">Characteristics 核心特征</span>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {analysis.keyElements?.map((item, idx) => (
                    <span key={idx} className="text-sm text-[#4a3728] font-medium">
                      ◈ {item}
                    </span>
                  ))}
                </div>
              </li>
            </ul>
          </section>

          <section>
            <h3 className="text-sm font-bold text-[#8b4513] tracking-[0.2em] border-b border-amber-100 mb-5 pb-2 uppercase">
              历史语境 / Context
            </h3>
            <p className="text-[#4a3728] leading-relaxed text-sm italic bg-amber-50/20 p-4 rounded border-l-2 border-amber-200">
              {analysis.historicalContext || "该曲目反映了当时音乐思想的深刻转变，捕捉了艺术探索的精髓。"}
            </p>
          </section>
        </div>

        <section className="bg-[#fffef5] p-8 md:p-12 rounded-lg border border-amber-100 italic relative shadow-inner">
          <div className="absolute -top-4 left-8 bg-white px-4 text-[#8b4513] font-serif text-4xl">“</div>
          <h3 className="text-2xl mb-6 text-[#4a3728] font-bold text-center">音乐学鉴赏评价</h3>
          <p className="text-[#2c1810] leading-[2.2] text-lg whitespace-pre-line text-justify">
            {analysis.appreciation}
          </p>
          <div className="absolute -bottom-8 right-8 bg-white px-4 text-[#8b4513] font-serif text-4xl rotate-180">“</div>
        </section>
      </div>
    </div>
  );
};

export default AnalysisDisplay;

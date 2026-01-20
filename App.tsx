
import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import AudioUploader from './components/AudioUploader';
import AnalysisDisplay from './components/AnalysisDisplay';
import MusicPlayer from './components/MusicPlayer';
import { analyzeClassicalAudio } from './services/geminiService';
import { MusicAnalysis, AppState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [analysis, setAnalysis] = useState<MusicAnalysis | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingTip, setLoadingTip] = useState(0);

  const tips = [
    "正在识别和声结构...",
    "正在分析乐器编制...",
    "正在匹配作曲家风格指纹...",
    "正在查阅音乐史文献...",
    "正在撰写深度鉴赏报告...",
    "捕捉乐曲中的情感波动..."
  ];

  // 初始检查 API Key 状态
  // Fix: Removed custom aistudio declaration that conflicted with global types and used type casting for safely accessing the pre-configured window.aistudio
  useEffect(() => {
    const checkKey = async () => {
      const aistudio = (window as any).aistudio;
      if (aistudio && typeof aistudio.hasSelectedApiKey === 'function') {
        try {
          const selected = await aistudio.hasSelectedApiKey();
          setHasKey(selected);
        } catch (err) {
          console.error("Error checking API key status:", err);
          setHasKey(false);
        }
      } else {
        // 非 AI Studio 环境，假设 Key 已注入
        setHasKey(true);
      }
    };
    checkKey();
  }, []);

  useEffect(() => {
    let interval: any;
    if (state === AppState.ANALYZING) {
      interval = setInterval(() => {
        setLoadingTip((prev) => (prev + 1) % tips.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [state]);

  const handleOpenKeyDialog = async () => {
    const aistudio = (window as any).aistudio;
    if (aistudio && typeof aistudio.openSelectKey === 'function') {
      try {
        await aistudio.openSelectKey();
        // Race condition: trigger key selection and proceed as per guidelines
        setHasKey(true); 
      } catch (err) {
        console.error("Failed to open key dialog", err);
      }
    }
  };

  const handleFileSelect = useCallback(async (file: File) => {
    setState(AppState.ANALYZING);
    setError(null);
    setAudioUrl(URL.createObjectURL(file));

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64String = (reader.result as string).split(',')[1];
        try {
          const result = await analyzeClassicalAudio(base64String, file.type);
          setAnalysis(result);
          setState(AppState.RESULT);
        } catch (err: any) {
          // If request fails with specific error message, reset key selection state
          if (err.message.includes("entity was not found") || err.message.includes("API key")) {
            setHasKey(false); 
          }
          setError(err.message || "分析失败，请确保上传了清晰的音频。");
          setState(AppState.ERROR);
        }
      };
      reader.onerror = () => {
        setError("文件读取失败。");
        setState(AppState.ERROR);
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      setError("发生意外错误，请刷新重试。");
      setState(AppState.ERROR);
    }
  }, []);

  const reset = () => {
    setState(AppState.IDLE);
    setAnalysis(null);
    setAudioUrl(null);
    setError(null);
  };

  // 如果 Key 尚未选择，显示授权界面
  if (hasKey === false) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 parchment-texture">
        <div className="max-w-md w-full bg-white/80 backdrop-blur-md p-10 border-t-8 border-[#4a3728] shadow-2xl text-center">
          <div className="text-5xl mb-6">📜</div>
          <h2 className="text-2xl font-bold text-[#4a3728] mb-4 font-serif">激活鉴赏核心</h2>
          <p className="text-[#6b5847] mb-8 leading-relaxed">
            为了开启 AI 深度乐理分析功能，请先授权您的 API 密钥。这就像是为留声机上紧发条。
          </p>
          <button 
            onClick={handleOpenKeyDialog}
            className="w-full py-4 bg-[#4a3728] text-[#fdfcf0] font-bold tracking-[0.2em] uppercase hover:bg-[#5d4634] transition-all shadow-lg"
          >
            授权 AI 鉴赏核心
          </button>
          <p className="mt-6 text-xs text-[#9c8b7c]">
            授权后，系统将能够连接到 Gemini Pro 智慧库。
          </p>
          <a 
            href="https://ai.google.dev/gemini-api/docs/billing" 
            target="_blank" 
            className="block mt-4 text-[10px] text-amber-600 underline"
          >
            了解关于 API 计费与设置
          </a>
        </div>
      </div>
    );
  }

  // 加载中状态（等待 Key 检查）
  if (hasKey === null) {
    return (
      <div className="min-h-screen flex items-center justify-center parchment-texture">
        <div className="animate-pulse text-[#8b4513] font-serif italic">正在调律...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 selection:bg-amber-200">
      <Header />
      
      <main className="max-w-5xl mx-auto px-4 mt-8">
        {state === AppState.IDLE && (
          <div className="animate-in fade-in zoom-in-95 duration-700">
            <AudioUploader onFileSelect={handleFileSelect} isLoading={false} />
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div>
                <div className="text-2xl mb-2 text-[#4a3728]">🎻</div>
                <h4 className="font-bold text-[#8b4513] mb-2 tracking-widest text-xs uppercase">声学特性分析</h4>
                <p className="text-sm text-[#6b5847]">AI 解析每一处和声结构，识别隐藏在音符间的意图。</p>
              </div>
              <div>
                <div className="text-2xl mb-2 text-[#4a3728]">🎹</div>
                <h4 className="font-bold text-[#8b4513] mb-2 tracking-widest text-xs uppercase">风格指纹鉴定</h4>
                <p className="text-sm text-[#6b5847]">跨越数世纪的风格数据库，精准定位创作源泉。</p>
              </div>
              <div>
                <div className="text-2xl mb-2 text-[#4a3728]">🖋️</div>
                <h4 className="font-bold text-[#8b4513] mb-2 tracking-widest text-xs uppercase">艺术美学洞察</h4>
                <p className="text-sm text-[#6b5847]">提供深度的专业乐评，升华您的聆听体验。</p>
              </div>
            </div>
          </div>
        )}

        {state === AppState.ANALYZING && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 border-4 border-amber-100 border-t-[#4a3728] rounded-full animate-spin mb-6"></div>
            <h2 className="text-3xl serif-font text-[#4a3728] italic mb-4">正在阅谱鉴赏...</h2>
            <p className="text-[#8b4513] font-medium tracking-wide transition-opacity duration-500">
              {tips[loadingTip]}
            </p>
          </div>
        )}

        {state === AppState.ERROR && (
          <div className="bg-red-50 border-t-4 border-red-400 p-10 rounded shadow-lg max-w-2xl mx-auto text-center">
            <h3 className="text-red-800 font-bold mb-4 text-xl italic font-serif">音律不谐</h3>
            <p className="text-red-700 mb-8">{error}</p>
            <button onClick={reset} className="px-8 py-3 bg-red-800 text-white rounded-sm hover:bg-red-900 transition-colors uppercase tracking-widest text-xs font-bold">
              返回重试
            </button>
          </div>
        )}

        {(state === AppState.RESULT && analysis) && (
          <div className="animate-in slide-in-from-bottom-8 duration-700">
            <div className="flex justify-between items-center mb-6">
              <button onClick={reset} className="text-[#8b4513] hover:text-[#4a3728] flex items-center gap-2 font-bold tracking-widest text-xs">
                ← 鉴定另一首名曲
              </button>
              <div className="text-[10px] uppercase tracking-[0.4em] text-[#9c8b7c] font-bold">Analysis Report</div>
            </div>
            
            <AnalysisDisplay analysis={analysis} />
            
            {audioUrl && <MusicPlayer key={audioUrl} audioUrl={audioUrl} />}
          </div>
        )}
      </main>

      <footer className="mt-40 text-center text-[#9c8b7c] text-sm italic py-16 border-t border-amber-100">
        <div className="max-w-xl mx-auto px-4">
          <p className="mb-4">“音乐是比一切智慧、一切哲学更高的启示。”</p>
          <p className="font-serif text-[#6b5847]">— 路德维希·凡·贝多芬</p>
        </div>
      </footer>
    </div>
  );
};

export default App;

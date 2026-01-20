
import { GoogleGenAI, Type } from "@google/genai";
import { MusicAnalysis } from "../types";

export const analyzeClassicalAudio = async (base64Audio: string, mimeType: string): Promise<MusicAnalysis> => {
  // Create a new GoogleGenAI instance right before making an API call to ensure it always uses the most up-to-date API key
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API key is missing. Please select a key via the authorize dialog.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const prompt = `
    你是一位世界级的音乐学家和古典音乐评论家。
    请分析提供的音频文件：
    1. 鉴定可能的作曲家或特定的音乐风格/时期（巴洛克、古典主义、浪漫主义、现代派等）。
    2. 识别乐器编制和节奏速度。
    3. 提供深度、富有诗意且极具洞察力的音乐鉴赏评价（乐评）。
    4. 尽可能提及相关的历史背景。

    **必须使用中文回答**。
    
    请按以下 JSON 格式返回响应：
    {
      "composer": "字符串（作曲家姓名或风格）",
      "era": "字符串（时期）",
      "genre": "字符串（体裁）",
      "tempo": "字符串（速度标记，如 Allegro）",
      "instrumentation": ["字符串数组（乐器）"],
      "keyElements": ["字符串数组（核心音乐特征）"],
      "appreciation": "字符串（详细的中文乐评段落）",
      "historicalContext": "字符串（历史背景描述）"
    }
  `;

  try {
    // Use gemini-3-pro-preview for complex reasoning tasks like musicological analysis
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Audio
            }
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            composer: { type: Type.STRING },
            era: { type: Type.STRING },
            genre: { type: Type.STRING },
            tempo: { type: Type.STRING },
            instrumentation: { type: Type.ARRAY, items: { type: Type.STRING } },
            keyElements: { type: Type.ARRAY, items: { type: Type.STRING } },
            appreciation: { type: Type.STRING },
            historicalContext: { type: Type.STRING }
          },
          required: ["composer", "era", "appreciation"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) throw new Error("AI 未能生成有效的分析报告。");
    
    return JSON.parse(resultText) as MusicAnalysis;
  } catch (error: any) {
    console.error("Gemini Analysis Error:", error);
    
    // 如果是权限或 Key 错误，抛出特定的错误消息
    if (error.message?.includes("API key") || error.message?.includes("entity was not found")) {
      throw new Error("API key 验证失败或已过期，请重新进行授权。");
    }
    
    throw new Error("分析过程中出现技术故障，请确保上传的是有效的音频文件。");
  }
};

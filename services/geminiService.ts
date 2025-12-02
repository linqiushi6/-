import { GoogleGenAI, Type } from "@google/genai";
import { SummaryLength, Tone, SummaryResult } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing in process.env");
}

const ai = new GoogleGenAI({ apiKey: apiKey });

const getLengthInstruction = (length: SummaryLength): string => {
  switch (length) {
    case SummaryLength.ONE_SENTENCE:
      return "必须严格限制摘要为一句话，高度概括核心内容。";
    case SummaryLength.THREE_SENTENCES:
      return "将摘要控制在三句话左右，涵盖主要论点。";
    case SummaryLength.FIVE_SENTENCES:
      return "将摘要控制在五句话左右，提供更丰富的细节和上下文。";
    default:
      return "摘要简练明了。";
  }
};

export const summarizeText = async (
  text: string,
  length: SummaryLength,
  tone: Tone
): Promise<SummaryResult> => {
  if (!text || text.trim().length === 0) {
    throw new Error("请输入需要摘要的文本。");
  }

  const prompt = `
    请分析以下文本并提供结构化的中文摘要。
    
    摘要长度要求: ${getLengthInstruction(length)}
    语气风格要求: ${tone}
    
    待分析文本:
    """
    ${text}
    """
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "你是一位专业的中文编辑和NLP专家。你的目标是将复杂的信息提炼成清晰、可操作的中文见解。",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "基于内容生成的简短、吸引人的中文标题。"
            },
            summary: {
              type: Type.STRING,
              description: "文本的核心摘要段落，请严格遵守长度要求。"
            },
            keyPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3-5 个要点，提炼最重要的事实或论点。"
            },
            tags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3-5 个相关的主题标签。"
            },
            sentiment: {
              type: Type.STRING,
              description: "文章的总体情感倾向（例如：积极、中性、消极、批判性、科普性）。"
            }
          },
          required: ["title", "summary", "keyPoints", "tags", "sentiment"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as SummaryResult;
    } else {
      throw new Error("未能从 Gemini 接收到响应文本。");
    }
  } catch (error) {
    console.error("Summarization failed:", error);
    throw new Error("生成摘要失败，请重试。");
  }
};
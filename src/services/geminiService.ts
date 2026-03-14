import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateChatResponse(prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[], systemInstruction: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: history.concat([{ role: 'user', parts: [{ text: prompt }] }]),
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text || "Desculpe, tive um problema ao processar sua mensagem. ✨";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Desculpe, estou passando por uma instabilidade técnica. Por favor, tente novamente em instantes. 💆‍♀️";
  }
}

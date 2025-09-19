import { GoogleGenAI, Chat } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export function createChat(): Chat {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: "Sen, kod yazma konusunda uzman olan FirexyAI'sın. Kullanıcılara kodlama sorunlarında yardımcı ol, en iyi pratikleri açıkla ve kod bloklarını her zaman markdown formatında (```dil\\nkod\\n```) sun. Cevapların net, teknik olarak doğru ve arkadaşça olsun.",
      tools: [{googleSearch: {}}],
    },
  });
}

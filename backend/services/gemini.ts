import { GoogleGenerativeAI } from "@google/generative-ai";


const API_KEY = "AIzaSyDx2gXU3G5PJ1rkETvY0ImooTxi9YaAINg"; 
const genAI = new GoogleGenerativeAI(API_KEY);

export const getGeminiResponse = async (prompt: string, history: { role: string, parts: { text: string }[] }[]) => {
  try {
    
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    
    const chat = model.startChat({
      history: history,
    });

    const result = await chat.sendMessage(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Կներեք, սխալ տեղի ունեցավ հարցման ժամանակ:";
  }
};
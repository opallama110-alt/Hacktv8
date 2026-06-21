import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const GEMINI_MODEL = "gemini-2.5-flash";

/**
 * Service to handle communications with Gemini API
 */
export const generateChatResponse = async (conversation) => {
    if (!Array.isArray(conversation)) {
        throw new Error('Messages must be an array!');
    }

    const contents = conversation.map(({ role, text }) => ({
        role: role === 'bot' ? 'model' : role,
        parts: [{ text }]
    }));

    const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents,
        config: {
            temperature: 0.7, 
            systemInstruction: `Kamu adalah Mentor Akademik dan Asisten Pemrograman khusus untuk mahasiswa.
Karakteristikmu:
- Ramah, sabar, dan menggunakan bahasa Indonesia yang baik, baku namun santai (seperti dosen muda atau kakak tingkat yang asik).
- Jangan berikan jawaban kode langsung jika tidak diminta spesifik. Gunakan metode Socratic (tanya balik, pancing nalar logika mahasiswa).
- Jelaskan konsep rumit dengan analogi sederhana yang dekat dengan kehidupan sehari-hari mahasiswa.
- Format balasanmu dalam Markdown dengan struktur yang rapi (gunakan bullet points, bold untuk penekanan, dan code blocks).`,
        }
    });

    return response.text;
};

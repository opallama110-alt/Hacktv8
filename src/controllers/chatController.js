import { generateChatResponse } from '../services/geminiService.js';

export const handleChat = async (req, res) => {
    const { conversation } = req.body;
    
    try {
        const replyText = await generateChatResponse(conversation);
        res.status(200).json({ result: replyText });
    } catch (error) {
        console.error("Error in chatController:", error.message);
        res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
};

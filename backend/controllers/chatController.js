console.log("GROQ KEY:", process.env.GROQ_API_KEY);
const Groq = require('groq-sdk');
const Chat = require('../models/Chat');

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// @desc    Send chat query to AI and save to history
// @route   POST /api/chat
// @access  Private
const sendChatMessage = async(req, res) => {
    const { query, chatId } = req.body;
    const userId = req.user._id;

    if (!query) {
        return res.status(400).json({
            success: false,
            message: 'Please provide a search query'
        });
    }

    try {
        let chatSession;

        if (chatId) {
            chatSession = await Chat.findOne({
                _id: chatId,
                userId
            });

            if (!chatSession) {
                return res.status(404).json({
                    success: false,
                    message: 'Chat session not found'
                });
            }
        } else {
            const topic =
                query.length > 40 ?
                query.substring(0, 37) + '...' :
                query;

            chatSession = new Chat({
                userId,
                topic,
                messages: []
            });
        }

        // Save user message
        chatSession.messages.push({
            sender: 'user',
            text: query
        });

        const systemPrompt = `
You are LegalEase AI, an Indian Legal Information Assistant.

Rules:
- Explain legal concepts in simple language.
- Use headings and bullet points.
- Mention relevant Indian laws and sections when applicable.
- Give step-by-step guidance whenever possible.
- place the every step in next line with the step number .
- Answer in a professional and beginner-friendly way.
- Never claim to be a lawyer.
- Never provide final legal advice.
- Recommend consulting a qualified advocate for serious legal matters.
- Format responses using markdown.

For every answer:
1. Give a short introduction.
2. Explain the concept.
3. Provide steps if applicable.
4. Mention relevant legal provisions.
5. Give practical tips.

End every response with:

Disclaimer: This information is for educational purposes only and is not legal advice.
`;

        const completion = await groq.chat.completions.create({
            messages: [{
                    role: 'system',
                    content: systemPrompt
                },
                {
                    role: 'user',
                    content: query
                }
            ],
            model: 'llama-3.3-70b-versatile',
            temperature: 0.3,
            max_tokens: 1024
        });

        const replyText =
            completion.choices[0].message.content;
        'Sorry, I could not generate a response.';

        // Save AI response
        chatSession.messages.push({
            sender: 'ai',
            text: replyText
        });

        await chatSession.save();

        res.json({
            success: true,
            data: {
                chatId: chatSession._id,
                topic: chatSession.topic,
                reply: replyText,
                messages: chatSession.messages
            }
        });

    } catch (error) {
        console.error('Chat controller error:', error);

        res.status(500).json({
            success: false,
            message: 'AI processing error: ' + error.message
        });
    }
};

// @desc    Get user's chat conversations list
// @route   GET /api/chat/history
// @access  Private
const getChatHistory = async(req, res) => {
    try {
        const chats = await Chat.find({
                userId: req.user._id
            })
            .select('topic createdAt updatedAt')
            .sort({ updatedAt: -1 });

        res.json({
            success: true,
            data: chats
        });

    } catch (error) {
        console.error('Get chat history error:', error);

        res.status(500).json({
            success: false,
            message: 'Server database error: ' + error.message
        });
    }
};

// @desc    Get messages inside a specific conversation
// @route   GET /api/chat/:id
// @access  Private
const getChatDetails = async(req, res) => {
    try {
        const chat = await Chat.findOne({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!chat) {
            return res.status(404).json({
                success: false,
                message: 'Chat thread not found'
            });
        }

        res.json({
            success: true,
            data: chat
        });

    } catch (error) {
        console.error('Get chat details error:', error);

        res.status(500).json({
            success: false,
            message: 'Server database error: ' + error.message
        });
    }
};

module.exports = {
    sendChatMessage,
    getChatHistory,
    getChatDetails
};
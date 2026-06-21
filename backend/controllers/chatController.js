const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const normalizeHistory = (history) => {
  if (!Array.isArray(history)) {
    return [];
  }

  return history
    .filter(Boolean)
    .map((item) => {
      const role = item.role === 'assistant' ? 'model' : item.role || 'user';
      const text = item.text ?? item.content ?? item.message ?? '';
      const parts = Array.isArray(item.parts)
        ? item.parts.map((part) => (typeof part === 'string' ? { text: String(part) } : part))
        : [{ text: String(text) }];

      return {
        role,
        parts,
      };
    })
    .filter((item) => Array.isArray(item.parts) && item.parts.length > 0);
};

exports.chat = async (req, res, next) => {
  try {
    const { message, history } = req.body;

    if (!message || !String(message).trim()) {
      return res.status(400).json({
        success: false,
        error: 'Message is required',
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        success: false,
        error: 'Gemini API key is not configured',
      });
    }

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: 'You are a professional business analytics assistant. Always respond in Armenian.',
    });

    const safeHistory = normalizeHistory(history);
    const chat = model.startChat({
      history: safeHistory.length ? safeHistory : undefined,
    });

    const result = await chat.sendMessage(message);
    const response = await result.response;

    return res.json({
      success: true,
      response: response.text(),
    });

  } catch (err) {
    console.error("Gemini Controller Error:", err);
    res.status(err.status || 500).json({
      success: false,
      error: err.message || "Internal Server Error"
    });
  }
};
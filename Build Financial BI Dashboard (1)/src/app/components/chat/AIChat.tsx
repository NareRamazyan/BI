import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, TrendingUp, PieChart, Calendar } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const suggestedQuestions = [
  { icon: TrendingUp, text: 'Որոնք են մեր եկամտի միտումները այս ամսում?' },
  { icon: PieChart, text: 'Ցույց տվեք մեր հիմնական ծախսային կենտրոնները' },
  { icon: Calendar, text: 'Համեմատեք այս ամսը անցյալ ամսին' },
  { icon: Sparkles, text: 'Տվեք ռազմավարական խորհրդատվություն' },
];

export function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your AI business analytics assistant. I can help you analyze business data, identify trends, and provide strategic insights. How can I help you today?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- API CALL TO BACKEND ---
  const getGeminiResponse = async (userMessage: string, history: Message[]): Promise<string> => {
    try {
      const token = localStorage.getItem('token'); 
      
      const formattedHistory = history
      .filter((msg, index) => !(index === 0 && msg.role === 'assistant')) // Հեռացնում է առաջին assistant message-ը
      .map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      }));

      const baseUrl = (import.meta as any).env.VITE_BACKEND_URL || "http://localhost:5000";

        const response = await fetch(`${baseUrl}/api/chat`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify({
          message: userMessage,
          history: formattedHistory, // Արդեն ճիշտ ձևաչափով
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        return data.response;
      } else {
        throw new Error(data.error || 'Unknown error');
      }
    } catch (error) {
      console.error('API error:', error);
      return "Ցավոք, սխալ տեղի ունեցավ սերվերի հետ կապ հաստատելիս:";
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    const historyForAI = [...messages];
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    try {
      const responseText = await getGeminiResponse(currentInput, historyForAI);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Ներողություն, տեխնիկական խնդիր առաջացավ:",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col bg-white border border-gray-200 shadow-md rounded-xl overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2D3E50' }}>
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 style={{ color: '#2D3E50' }} className="font-bold text-sm">AI բիզնես խորհրդատու</h3>
            <p className="text-xs" style={{ color: '#2D3E50' }}>Կապված է • Պատրաստ է օգնել</p>
          </div>
        </div>
      </div>

      {/* Messages List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm"
              style={{ backgroundColor: message.role === 'user' ? '#baba88' : '#2D3E50' }}
            >
              {message.role === 'user' ? (
                <User className="w-5 h-5 text-white" />
              ) : (
                <Bot className="w-5 h-5 text-white" />
              )}
            </div>
            <div className={`max-w-[80%] md:max-w-[70%] flex flex-col ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`rounded-2xl px-4 py-3 text-sm ${
                  message.role === 'user'
                    ? 'bg-gray-200 border border-gray-300'
                    : 'bg-white border border-gray-200 shadow-sm'
                }`}
                style={{ color: '#2D3E50' }}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
              <p className="text-[10px] text-gray-500 mt-1 px-2 uppercase font-medium">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2D3E50' }}>
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ backgroundColor: '#2D3E50', animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ backgroundColor: '#2D3E50', animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ backgroundColor: '#2D3E50', animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {messages.length === 1 && (
        <div className="px-4 pb-4 bg-gray-50">
          <p className="text-gray-600 text-[11px] font-bold uppercase mb-3 px-1">Առաջարկվող հարցեր:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {suggestedQuestions.map((question, index) => {
              const Icon = question.icon;
              return (
                <button
                  key={index}
                  onClick={() => handleSuggestedQuestion(question.text)}
                  className="flex items-center gap-2 p-3 bg-white hover:bg-gray-100 border border-gray-200 rounded-xl text-left text-xs text-gray-700 transition-all shadow-sm"
                >
                  <Icon className="w-4 h-4 flex-shrink-0" style={{ color: '#2D3E50' }} />
                  <span>{question.text}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Input Section */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Հարցրեք ձեր բիզնես վերլուծությունների մասին..."
            className="flex-1 bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2D3E50]/20 transition-all"
            style={{ color: '#2D3E50' }}
          />
          <button
            onClick={handleSendMessage}
            disabled={!input.trim() || isTyping}
            className="text-white p-3 rounded-xl transition-all shadow-md disabled:bg-gray-300 hover:opacity-90 active:scale-95"
            style={{ backgroundColor: !input.trim() || isTyping ? '#6b7280' : '#2D3E50' }}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
import { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X, Bot, User, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { cn } from '../lib/utils';

// AI Assistant UI for HR
export default function AIAssistant({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([
    { role: 'ai', content: 'أهلاً بك! أنا مساعد الموارد البشرية الذكي لشركة HossamELwardany. كيف يمكنني مساعدتك اليوم؟ يمكنني اقتراح أسئلة مقابلة، كتابة سياسات، أو المساعدة في تحليل الأداء.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      // Initialize Gemini API
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
      const model = ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { role: 'user', parts: [{ text: `You are an expert HR Assistant for HossamELwardany HR System. Answer in Arabic. The user says: ${userMsg}` }] }
        ],
        config: {
          systemInstruction: "You are a professional HR assistant. You help managers and employees with HR tasks like recruitment, policy writing, performance evaluation, and onboarding in the Egyptian Arabic context if necessary, but maintain professional Arabic. Be concise and helpful.",
        }
      });

      const response = await model;
      const aiText = response.text || "عذراً، لم أستطع معالجة طلبك حالياً.";
      
      setMessages(prev => [...prev, { role: 'ai', content: aiText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: 'حدث خطأ أثناء التواصل مع النظام الذكي. يرجى التأكد من مفتاح API أو المحاولة لاحقاً.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 left-0 w-96 bg-white shadow-2xl z-[60] flex flex-col border-r border-slate-200 animate-in slide-in-from-left duration-300">
      <div className="p-6 bg-brand-primary text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-secondary flex items-center justify-center shadow-lg">
            <Sparkles size={20} />
          </div>
          <div>
            <h3 className="font-bold">مساعد HR الذكي</h3>
            <p className="text-[10px] text-brand-accent uppercase tracking-widest">Powered by Gemini AI</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-all">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
        {messages.map((msg, i) => (
          <div key={i} className={cn(
            "flex gap-3 max-w-[85%]",
            msg.role === 'user' ? "mr-auto flex-row-reverse" : "ml-auto"
          )}>
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm",
              msg.role === 'user' ? "bg-brand-secondary text-white" : "bg-white text-brand-primary"
            )}>
              {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={cn(
              "p-3 rounded-2xl text-xs leading-relaxed shadow-sm",
              msg.role === 'user' ? "bg-brand-secondary text-white rounded-tr-none" : "bg-white text-slate-700 rounded-tl-none border border-slate-100"
            )}>
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 ml-auto max-w-[85%]">
            <div className="w-8 h-8 rounded-lg bg-white text-brand-primary flex items-center justify-center shrink-0 shadow-sm border border-slate-100">
              <Loader2 className="animate-spin" size={16} />
            </div>
            <div className="p-3 rounded-2xl rounded-tl-none bg-white text-slate-400 text-xs shadow-sm border border-slate-100 flex items-center gap-2">
              <span className="w-1 h-1 bg-slate-300 rounded-full animate-bounce"></span>
              <span className="w-1 h-1 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1 h-1 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-6 bg-white border-t border-slate-100">
        <div className="relative">
          <textarea 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            placeholder="اسألني عن أي شيء يخص الـ HR..."
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pr-4 pl-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-secondary/20 transition-all resize-none h-20"
          ></textarea>
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute left-3 bottom-3 p-2 bg-brand-primary text-white rounded-xl hover:bg-slate-800 disabled:opacity-50 transition-all shadow-md"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

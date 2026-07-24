import React, { useState, useRef, useEffect } from "react";
import { PatientProfile, ChatMessage } from "../../types";
import {
  Stethoscope,
  Send,
  Bot,
  User,
  Sparkles,
  Loader2,
  Trash2,
  Pill,
  Activity,
  HeartPulse,
} from "lucide-react";

interface MedicalAssistantChatProps {
  profile: PatientProfile;
}

export const MedicalAssistantChat: React.FC<MedicalAssistantChatProps> = ({ profile }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-welcome",
      sender: "ai",
      text: `أهلاً بك يا ${profile.name || "عزيزي المريض"}! أنا "المساعد الطبي الذكي".\n\nأنا هنا للإجابة عن استفساراتك الصحية، شرح الأدوية والجرعات، تفسير التحاليل والتقارير الطبية، وتقديم التوعية الصحية العامة. كيف يمكنني مساعدتك اليوم؟`,
      timestamp: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: "user-" + Date.now(),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          history: messages,
          userProfile: profile,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "حدث خطأ في محادثة الذكاء الاصطناعي.");
      }

      const aiMsg: ChatMessage = {
        id: "ai-" + Date.now(),
        sender: "ai",
        text: data.text || "عذراً، لم أستطع فهم الطلب بالكامل.",
        timestamp: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: "err-" + Date.now(),
        sender: "ai",
        text: "عذراً، حدث خطأ أثناء معالجة استفسارك الطبي. يرجى المحاولة لاحقاً.",
        timestamp: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    if (confirm("هل تريد مسح محادثة الاستشارة الحالية؟")) {
      setMessages([
        {
          id: "msg-welcome",
          sender: "ai",
          text: `تم بدء محادثة جديدة مع "المساعد الطبي الذكي". كيف أستطيع خدمتك؟`,
          timestamp: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }
  };

  const quickPrompts = [
    { label: "شرح نتائج تحليل السكر التراكمي", icon: Activity },
    { label: "ما هي الجرعة الآمنة للبنادول؟", icon: Pill },
    { label: "نصائح للتعامل مع ارتفاع ضغط الدم", icon: HeartPulse },
    { label: "كيف أفرق بين نزلات البرد والانفلونزا؟", icon: Stethoscope },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-l from-blue-600 to-blue-500 text-white p-5 rounded-3xl shadow-lg shadow-blue-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white border border-white/30">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-['Cairo'] flex items-center gap-2">
              <span>المساعد الذكي (AI)</span>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-400 text-emerald-950 font-extrabold">
                متصل الآن
              </span>
            </h2>
            <p className="text-xs text-blue-100">اسأل سؤالاً طبياً أو استفسر عن أ دويتك أو نتائج تحاليلك</p>
          </div>
        </div>

        <button
          onClick={handleClearChat}
          title="مسح المحادثة"
          className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Chat Messages Container */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm h-[520px] flex flex-col overflow-hidden">
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[88%] sm:max-w-[78%] ${
                msg.sender === "user" ? "mr-auto flex-row-reverse" : "ml-auto"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white ${
                  msg.sender === "user" ? "bg-slate-700" : "bg-blue-600"
                }`}
              >
                {msg.sender === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>

              <div
                className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-['Tajawal'] ${
                  msg.sender === "user"
                    ? "bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200/80"
                    : "bg-blue-50 text-blue-900 rounded-tr-none font-medium border border-blue-100"
                }`}
              >
                {msg.text}
                <div
                  className={`text-[10px] mt-2 font-medium ${
                    msg.sender === "user" ? "text-slate-400 text-left" : "text-blue-400 text-right"
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-slate-500 text-xs font-bold p-3 bg-blue-50 rounded-2xl w-fit border border-blue-100 animate-pulse">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              <span>الطبيب الذكي يفكر ويكتب الإجابة الطبية...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-bold text-slate-500 whitespace-nowrap flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>مقترحات:</span>
          </span>
          {quickPrompts.map((prompt, idx) => {
            const Icon = prompt.icon;
            return (
              <button
                key={idx}
                onClick={() => handleSend(prompt.label)}
                disabled={loading}
                className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-blue-400 hover:bg-blue-50 text-xs font-medium whitespace-nowrap flex items-center gap-1.5 transition-all shadow-2xs"
              >
                <Icon className="w-3.5 h-3.5 text-blue-600" />
                <span>{prompt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Input Form */}
        <div className="p-3 sm:p-4 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="اسأل سؤالاً طبياً..."
            className="flex-1 px-4 py-3 rounded-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-xs sm:text-sm"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className="p-3.5 rounded-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold transition-all shadow-md shrink-0 flex items-center justify-center"
          >
            <Send className="w-5 h-5 rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
};

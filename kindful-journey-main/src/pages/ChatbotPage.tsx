import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ChatBubble from "@/components/ChatBubble";
import { chatMessages, type ChatMessage } from "@/data/mockData";

const ChatbotPage = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessage[]>(chatMessages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    const studentMsg: ChatMessage = {
      id: messages.length + 1,
      sender: 'student',
      text: input,
      type: 'normal',
    };
    setMessages(prev => [...prev, studentMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const botReply: ChatMessage = {
        id: messages.length + 2,
        sender: 'bot',
        text: "That's a great thought! 🌟 Keep thinking about how your actions can make others feel safe and respected.",
        type: 'correct',
      };
      setMessages(prev => [...prev, botReply]);
      setTyping(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <motion.div
        className="gradient-sky px-6 pt-12 pb-6 rounded-b-[2rem]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-lg mx-auto">
          <button onClick={() => navigate(-1)} className="text-primary-foreground mb-2 flex items-center gap-1 text-sm">
            <ArrowLeft size={16} /> Back
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-card/20 backdrop-blur flex items-center justify-center">
              <span className="text-lg">🤖</span>
            </div>
            <div className="text-primary-foreground">
              <h1 className="text-lg font-bold font-display">Learning Buddy</h1>
              <p className="text-xs opacity-80">Let's check what you learned!</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 max-w-lg mx-auto w-full">
        {messages.map((msg, i) => (
          <ChatBubble key={msg.id} message={msg} index={i} />
        ))}

        {typing && (
          <motion.div
            className="flex gap-1 px-4 py-3 glass rounded-2xl w-fit"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-muted-foreground"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 0.5, delay: i * 0.15, repeat: Infinity }}
              />
            ))}
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border bg-card">
        <div className="max-w-lg mx-auto flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your answer..."
            className="flex-1 glass rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-sky"
          />
          <motion.button
            onClick={handleSend}
            className="gradient-sky text-primary-foreground p-3 rounded-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Send size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default ChatbotPage;

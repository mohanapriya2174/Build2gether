import { motion } from "framer-motion";
import type { ChatMessage } from "@/data/mockData";

interface ChatBubbleProps {
  message: ChatMessage;
  index: number;
}

const ChatBubble = ({ message, index }: ChatBubbleProps) => {
  const isBot = message.sender === 'bot';

  const bgClass = message.type === 'correct'
    ? 'gradient-mint'
    : message.type === 'incorrect'
    ? 'gradient-peach'
    : isBot
    ? 'glass'
    : 'gradient-sky';

  const textClass = (message.type === 'correct' || message.type === 'incorrect' || !isBot)
    ? 'text-primary-foreground'
    : '';

  return (
    <motion.div
      className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-3`}
      initial={{ opacity: 0, x: isBot ? -20 : 20, y: 10 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.15 }}
    >
      {isBot && (
        <div className="w-8 h-8 rounded-full gradient-sky flex items-center justify-center mr-2 shrink-0 mt-1">
          <span className="text-sm">🤖</span>
        </div>
      )}
      <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${bgClass} ${textClass}`}>
        <p className="text-sm leading-relaxed">{message.text}</p>
      </div>
    </motion.div>
  );
};

export default ChatBubble;

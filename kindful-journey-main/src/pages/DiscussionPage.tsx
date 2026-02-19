import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, CheckCircle } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import ChatBubble from "@/components/ChatBubble";
import { lessons, discussionPrompts, discussionBotReplies, type ChatMessage } from "@/data/mockData";

const DiscussionPage = () => {
  const navigate = useNavigate();
  const { lessonId } = useParams();
  const id = lessonId ? parseInt(lessonId) : 4;
  const lesson = lessons.find(l => l.id === id) || lessons[3];

  const initialMessages = discussionPrompts[id] || [
    { id: 1, sender: 'bot' as const, text: `Let's discuss what you learned in "${lesson.title}"! 🌟 Share your thoughts.`, type: 'normal' as const },
  ];

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [studentMessageCount, setStudentMessageCount] = useState(0);
  const [discussionComplete, setDiscussionComplete] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const handleSend = () => {
    if (!input.trim() || discussionComplete) return;

    const studentMsg: ChatMessage = {
      id: messages.length + 1,
      sender: 'student',
      text: input,
      type: 'normal',
    };
    setMessages(prev => [...prev, studentMsg]);
    setInput("");
    const newCount = studentMessageCount + 1;
    setStudentMessageCount(newCount);
    setTyping(true);

    setTimeout(() => {
      const reply = discussionBotReplies[Math.floor(Math.random() * discussionBotReplies.length)];
      const botReply: ChatMessage = {
        id: messages.length + 2,
        sender: 'bot',
        text: newCount >= 3
          ? `${reply} You've shared some wonderful thoughts! 🎉 Your discussion is complete.`
          : reply,
        type: newCount >= 3 ? 'correct' : 'normal',
      };
      setMessages(prev => [...prev, botReply]);
      setTyping(false);

      if (newCount >= 3) {
        setDiscussionComplete(true);
      }
    }, 1200);
  };

  const handleFinishDiscussion = () => {
    setDiscussionComplete(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <motion.div
        className="gradient-sky px-6 pt-12 pb-5 rounded-b-[2rem] shrink-0"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-lg mx-auto">
          <button onClick={() => navigate(`/lesson/${id}`)} className="text-primary-foreground mb-2 flex items-center gap-1 text-sm">
            <ArrowLeft size={16} /> Back to Lesson
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-card/20 backdrop-blur flex items-center justify-center">
              <span className="text-lg">💬</span>
            </div>
            <div className="text-primary-foreground">
              <h1 className="text-lg font-bold font-display">{lesson.title}</h1>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-0.5 rounded-full bg-card/20 backdrop-blur-sm">Discussion Time ✨</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Progress indicator */}
      {!discussionComplete && (
        <div className="max-w-lg mx-auto w-full px-6 pt-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Messages: {studentMessageCount}/3</span>
            <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full gradient-mint rounded-full"
                animate={{ width: `${Math.min((studentMessageCount / 3) * 100, 100)}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 max-w-lg mx-auto w-full">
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

        {/* Completion card */}
        <AnimatePresence>
          {discussionComplete && (
            <motion.div
              className="glass rounded-2xl p-6 text-center mt-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <motion.div
                className="text-5xl mb-3"
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 0.6 }}
              >
                🎉
              </motion.div>
              <h3 className="font-bold font-display text-lg mb-1">Discussion Complete!</h3>
              <p className="text-sm text-muted-foreground mb-4">Your lesson is now fully completed.</p>
              <div className="flex gap-3 justify-center">
                <motion.button
                  onClick={() => navigate(`/lesson/${id}`)}
                  className="gradient-mint text-primary-foreground px-5 py-2.5 rounded-xl font-semibold font-display text-sm"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  📘 Back to Lesson
                </motion.button>
                <motion.button
                  onClick={() => navigate("/")}
                  className="glass px-5 py-2.5 rounded-xl font-semibold font-display text-sm"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  🏠 Home
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border bg-card shrink-0 sticky bottom-0">
        <div className="max-w-lg mx-auto flex gap-2">
          {!discussionComplete ? (
            <>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Share your thoughts..."
                className="flex-1 glass rounded-full px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-sky"
              />
              <motion.button
                onClick={handleSend}
                className="gradient-sky text-primary-foreground p-3 rounded-full"
                whileHover={{ scale: 1.05, boxShadow: "var(--shadow-glow)" }}
                whileTap={{ scale: 0.95 }}
              >
                <Send size={18} />
              </motion.button>
              {studentMessageCount >= 1 && (
                <motion.button
                  onClick={handleFinishDiscussion}
                  className="gradient-mint text-primary-foreground p-3 rounded-full"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="Finish Discussion"
                >
                  <CheckCircle size={18} />
                </motion.button>
              )}
            </>
          ) : (
            <div className="w-full text-center text-sm text-muted-foreground py-2">
              ✅ Discussion completed — lesson unlocked!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiscussionPage;

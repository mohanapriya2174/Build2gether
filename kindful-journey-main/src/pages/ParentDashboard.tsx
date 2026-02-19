import { motion } from "framer-motion";
import { ArrowLeft, Clock, AlertCircle, MessageCircle, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ProgressRing from "@/components/ProgressRing";
import { lessons } from "@/data/mockData";

const timelineItems = [
  { date: "Today", lesson: "Respecting Differences", status: "In Progress", emoji: "🌈", discussionDone: false },
  { date: "Yesterday", lesson: "Safe Online Habits", status: "Completed", emoji: "🛡️", discussionDone: true },
  { date: "2 days ago", lesson: "Telling the Truth", status: "Completed", emoji: "🌟", discussionDone: true },
  { date: "4 days ago", lesson: "Being Kind to Others", status: "Completed", emoji: "💖", discussionDone: true },
];

const attentionAreas = [
  { area: "Online Safety", note: "Struggled with identifying unsafe websites", severity: "medium" },
  { area: "Emotional Awareness", note: "Could benefit from more practice", severity: "low" },
];

const ParentDashboard = () => {
  const navigate = useNavigate();
  const completedCount = lessons.filter(l => l.status === 'completed').length;
  const discussionsCompleted = lessons.filter(l => l.discussionStatus === 'completed').length;
  const progress = Math.round((completedCount / lessons.length) * 100);

  return (
    <div className="min-h-screen pb-20">
      <motion.div
        className="gradient-warm px-6 pt-12 pb-8 rounded-b-[2rem]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-lg mx-auto">
          <button onClick={() => navigate("/")} className="text-primary-foreground mb-3 flex items-center gap-1 text-sm">
            <ArrowLeft size={16} /> Switch Role
          </button>
          <h1 className="text-xl font-bold font-display text-primary-foreground">👨‍👩‍👧 Parent View</h1>
          <p className="text-sm text-primary-foreground/80 mt-1">Aisha's learning progress</p>
        </div>
      </motion.div>

      <div className="max-w-lg mx-auto px-6 -mt-4 space-y-6">
        {/* Child Progress */}
        <motion.div
          className="glass rounded-2xl p-6 flex items-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <ProgressRing progress={progress} size={100} strokeWidth={8}>
            <div className="text-center">
              <span className="text-2xl">🧒</span>
            </div>
          </ProgressRing>
          <div>
            <h2 className="font-bold font-display text-lg">Aisha M.</h2>
            <p className="text-sm text-muted-foreground">Age 10 · Grade 5</p>
            <p className="text-sm mt-2">
              <span className="font-bold text-accent">{completedCount}</span>
              <span className="text-muted-foreground"> of {lessons.length} lessons done</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">🔥 5-day streak</p>
            <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
              <MessageCircle size={10} /> {discussionsCompleted} discussions completed
            </p>
          </div>
        </motion.div>

        {/* Attention Cards */}
        {attentionAreas.length > 0 && (
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-lg font-bold font-display">⚠️ Needs Attention</h2>
            {attentionAreas.map((item, i) => (
              <motion.div
                key={item.area}
                className="glass rounded-2xl p-4 border-l-4 border-peach"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ x: 2 }}
              >
                <div className="flex items-start gap-3">
                  <AlertCircle size={16} className="text-peach mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">{item.area}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.note}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Timeline */}
        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-lg font-bold font-display mb-4">📅 Recent Activity</h2>
          <div className="space-y-4">
            {timelineItems.map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <span className="text-xl">{item.emoji}</span>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{item.lesson}</p>
                  <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                    <Clock size={10} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{item.date}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                      item.status === 'Completed' ? 'gradient-mint text-primary-foreground' : 'gradient-sky text-primary-foreground'
                    }`}>
                      {item.status}
                    </span>
                    {item.discussionDone ? (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full gradient-mint text-primary-foreground flex items-center gap-0.5">
                        <Check size={8} /> Discussion
                      </span>
                    ) : (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground flex items-center gap-0.5">
                        <MessageCircle size={8} /> Pending
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ParentDashboard;

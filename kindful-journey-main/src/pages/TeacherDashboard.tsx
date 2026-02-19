import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Search, Users, Activity, AlertTriangle, TrendingUp, ChevronDown, ChevronUp, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { students } from "@/data/mockData";
import ProgressRing from "@/components/ProgressRing";

const stats = [
  { label: "Total Students", value: 28, icon: Users, emoji: "👩‍🎓", gradient: "gradient-sky" },
  { label: "Active Today", value: 15, icon: Activity, emoji: "💚", gradient: "gradient-mint" },
  { label: "Needs Attention", value: 3, icon: AlertTriangle, emoji: "⚠️", gradient: "gradient-peach" },
  { label: "Avg Score", value: "78%", icon: TrendingUp, emoji: "📈", gradient: "gradient-warm" },
];

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filtered = students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen pb-20">
      <motion.div
        className="gradient-sky px-6 pt-12 pb-8 rounded-b-[2rem]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-lg mx-auto">
          <button onClick={() => navigate("/")} className="text-primary-foreground mb-3 flex items-center gap-1 text-sm">
            <ArrowLeft size={16} /> Switch Role
          </button>
          <h1 className="text-xl font-bold font-display text-primary-foreground">👩‍🏫 Teacher Dashboard</h1>
          <p className="text-sm text-primary-foreground/80 mt-1">Monitor student progress</p>
        </div>
      </motion.div>

      <div className="max-w-lg mx-auto px-4 -mt-4 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass rounded-2xl p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              whileHover={{ y: -3 }}
            >
              <span className="text-xl">{stat.emoji}</span>
              <p className="text-2xl font-bold font-display mt-1">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Search */}
        <motion.div
          className="glass rounded-xl flex items-center gap-2 px-4 py-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Search size={16} className="text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search students..."
            className="flex-1 bg-transparent outline-none text-sm"
          />
        </motion.div>

        {/* Student List */}
        <div className="space-y-3">
          {filtered.map((student, i) => (
            <motion.div
              key={student.id}
              className="glass rounded-2xl overflow-hidden"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.08 }}
              whileHover={{ y: -2, boxShadow: "var(--shadow-glow)" }}
            >
              <button
                onClick={() => setExpandedId(expandedId === student.id ? null : student.id)}
                className="w-full flex items-center gap-3 p-4"
              >
                <span className="text-2xl">{student.avatar}</span>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold font-display text-sm">{student.name}</p>
                    {student.needsAttention && (
                      <span className="text-[10px] gradient-peach text-primary-foreground px-2 py-0.5 rounded-full">Attention</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">Age {student.age} · {student.lastActive}</p>
                </div>
                <ProgressRing progress={student.progress} size={40} strokeWidth={4}>
                  <span className="text-[10px] font-bold">{student.progress}%</span>
                </ProgressRing>
                {expandedId === student.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              <AnimatePresence>
                {expandedId === student.id && (
                  <motion.div
                    className="px-4 pb-4"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="border-t border-border pt-3 space-y-2">
                      <div className="flex gap-4 text-xs">
                        <span>📚 {student.lessonsCompleted}/{student.totalLessons} lessons</span>
                      </div>

                      {/* Discussion Status */}
                      {student.discussionStats && (
                        <div>
                          <p className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1">
                            <MessageCircle size={10} /> Discussion Status
                          </p>
                          <div className="flex gap-2 flex-wrap">
                            <span className="text-[10px] gradient-mint text-primary-foreground px-2 py-0.5 rounded-full">
                              ✅ {student.discussionStats.completed} Completed
                            </span>
                            {student.discussionStats.inProgress > 0 && (
                              <span className="text-[10px] gradient-sky text-primary-foreground px-2 py-0.5 rounded-full">
                                💬 {student.discussionStats.inProgress} In Progress
                              </span>
                            )}
                            {student.discussionStats.notStarted > 0 && (
                              <span className="text-[10px] bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                                ⏳ {student.discussionStats.notStarted} Not Started
                              </span>
                            )}
                          </div>
                          {/* Placeholders */}
                          <div className="mt-2 space-y-1">
                            <div className="text-[10px] text-muted-foreground bg-muted/50 rounded-lg px-3 py-2">
                              💬 Chat summary placeholder — AI insights will appear here
                            </div>
                          </div>
                        </div>
                      )}

                      {student.strengths.length > 0 && (
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Strengths</p>
                          <div className="flex gap-1 flex-wrap">
                            {student.strengths.map(s => (
                              <span key={s} className="text-[10px] gradient-mint text-primary-foreground px-2 py-0.5 rounded-full">{s}</span>
                            ))}
                          </div>
                        </div>
                      )}
                      {student.areasToImprove.length > 0 && (
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Needs Improvement</p>
                          <div className="flex gap-1 flex-wrap">
                            {student.areasToImprove.map(a => (
                              <span key={a} className="text-[10px] gradient-peach text-primary-foreground px-2 py-0.5 rounded-full">{a}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;

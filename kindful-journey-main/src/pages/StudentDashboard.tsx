import { motion } from "framer-motion";
import ProgressRing from "@/components/ProgressRing";
import JourneyPath from "@/components/JourneyPath";
import { lessons } from "@/data/mockData";
import { useNavigate } from "react-router-dom";
import type { Lesson } from "@/data/mockData";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const completedCount = lessons.filter((l) => l.status === "completed").length;
  const progress = Math.round((completedCount / lessons.length) * 100);

  const handleSelectLesson = (lesson: Lesson) => {
    navigate(`/lesson/${lesson.id}`);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <motion.div
        className="gradient-sky px-6 pt-12 pb-16 rounded-b-[2rem]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-4">
            <ProgressRing progress={progress} size={72} strokeWidth={6}>
              <span className="text-2xl">🧒</span>
            </ProgressRing>
            <div className="text-primary-foreground">
              <motion.h1
                className="text-xl font-bold font-display"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                Welcome back, Aisha! 🌟
              </motion.h1>
              <motion.p
                className="text-sm opacity-90 mt-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.9 }}
                transition={{ delay: 0.5 }}
              >
                Continue your learning journey
              </motion.p>
            </div>
          </div>

          {/* Stats */}
          <motion.div
            className="flex gap-3 mt-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {[
              { label: "Completed", value: completedCount, emoji: "✅" },
              { label: "In Progress", value: 1, emoji: "📖" },
              { label: "Streak", value: "5 days", emoji: "🔥" },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex-1 bg-card/20 backdrop-blur-sm rounded-xl p-3 text-center"
              >
                <p className="text-lg font-bold text-primary-foreground">
                  {stat.emoji} {stat.value}
                </p>
                <p className="text-xs text-primary-foreground/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Journey Map */}
      <div className="max-w-lg mx-auto -mt-6 px-2">
        <motion.div
          className="glass rounded-2xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-lg font-bold font-display mb-2 px-2">
            🗺️ Your Learning Path
          </h2>
          <JourneyPath lessons={lessons} onSelectLesson={handleSelectLesson} />
        </motion.div>
      </div>
    </div>
  );
};

export default StudentDashboard;

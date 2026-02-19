import { motion } from "framer-motion";
import { ArrowLeft, Award, BookOpen, Shield, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ProgressRing from "@/components/ProgressRing";

const skills = [
  { name: "Kindness", progress: 85, color: "sky", icon: Heart },
  { name: "Safety", progress: 60, color: "mint", icon: Shield },
  { name: "Honesty", progress: 75, color: "peach", icon: Award },
  { name: "Social Skills", progress: 50, color: "lavender", icon: BookOpen },
];

const badges = [
  { emoji: "🌟", title: "First Lesson", earned: true },
  { emoji: "🔥", title: "3-Day Streak", earned: true },
  { emoji: "💎", title: "Perfect Score", earned: true },
  { emoji: "🏆", title: "Half Way", earned: false },
  { emoji: "🎓", title: "Graduate", earned: false },
  { emoji: "🦸", title: "Safety Hero", earned: false },
];

const colorClasses: Record<string, string> = {
  sky: "gradient-sky",
  mint: "gradient-mint",
  peach: "gradient-peach",
  lavender: "gradient-warm",
};

const StudentProgress = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-20">
      <motion.div
        className="gradient-sky px-6 pt-12 pb-8 rounded-b-[2rem]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-lg mx-auto">
          <button onClick={() => navigate(-1)} className="text-primary-foreground mb-3 flex items-center gap-1 text-sm">
            <ArrowLeft size={16} /> Back
          </button>
          <h1 className="text-xl font-bold font-display text-primary-foreground">📊 My Progress</h1>
        </div>
      </motion.div>

      <div className="max-w-lg mx-auto px-6 -mt-4 space-y-6">
        {/* Overall */}
        <motion.div
          className="glass rounded-2xl p-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <ProgressRing progress={72} size={120} strokeWidth={10}>
            <div className="text-center">
              <p className="text-2xl font-bold font-display">72%</p>
              <p className="text-[10px] text-muted-foreground">Overall</p>
            </div>
          </ProgressRing>
        </motion.div>

        {/* Skills */}
        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-lg font-bold font-display mb-4">🎯 Skill Progress</h2>
          <div className="space-y-4">
            {skills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <Icon size={14} className="text-muted-foreground" />
                      <span className="text-sm font-semibold">{skill.name}</span>
                    </div>
                    <span className="text-sm font-bold">{skill.progress}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${colorClasses[skill.color]}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.progress}%` }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Badges */}
        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-lg font-bold font-display mb-4">🏅 Achievements</h2>
          <div className="grid grid-cols-3 gap-3">
            {badges.map((badge, i) => (
              <motion.div
                key={badge.title}
                className={`text-center p-3 rounded-xl ${badge.earned ? 'glass' : 'bg-muted/50 opacity-40'}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: badge.earned ? 1 : 0.4, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.08 }}
                whileHover={badge.earned ? { scale: 1.05 } : {}}
              >
                <span className="text-2xl">{badge.emoji}</span>
                <p className="text-[10px] font-semibold mt-1">{badge.title}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default StudentProgress;

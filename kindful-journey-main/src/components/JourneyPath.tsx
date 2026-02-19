import { motion } from "framer-motion";
import { Lock, Check, Star, RotateCcw, MessageCircle, Sparkles } from "lucide-react";
import type { Lesson } from "@/data/mockData";

interface JourneyPathProps {
  lessons: Lesson[];
  onSelectLesson: (lesson: Lesson) => void;
}

const statusConfig = {
  locked: {
    bg: "bg-muted",
    border: "border-border",
    icon: Lock,
    textColor: "text-muted-foreground",
  },
  available: {
    bg: "gradient-sky",
    border: "border-sky shadow-glow",
    icon: Star,
    textColor: "text-primary-foreground",
  },
  completed: {
    bg: "gradient-mint",
    border: "border-mint",
    icon: Check,
    textColor: "text-primary-foreground",
  },
  review: {
    bg: "gradient-peach",
    border: "border-peach",
    icon: RotateCcw,
    textColor: "text-primary-foreground",
  },
};

const JourneyPath = ({ lessons, onSelectLesson }: JourneyPathProps) => {
  return (
    <div className="relative py-8 px-4">
      {/* Path line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2">
        <motion.div
          className="w-full h-full gradient-sky rounded-full opacity-30"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ transformOrigin: "top" }}
        />
      </div>

      <div className="relative space-y-6">
        {lessons.map((lesson, index) => {
          const config = statusConfig[lesson.status];
          const Icon = config.icon;
          const isEven = index % 2 === 0;
          const needsDiscussion = lesson.status !== 'locked' && lesson.discussionStatus !== 'completed' && lesson.status !== 'review';

          return (
            <motion.div
              key={lesson.id}
              className={`flex items-center gap-4 ${isEven ? "flex-row" : "flex-row-reverse"}`}
              initial={{ opacity: 0, x: isEven ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className={`flex-1 ${isEven ? "text-right" : "text-left"}`}>
                <motion.button
                  onClick={() => lesson.status !== 'locked' && onSelectLesson(lesson)}
                  disabled={lesson.status === 'locked'}
                  className={`glass rounded-2xl p-4 inline-block text-left max-w-[200px] w-full transition-all ${
                    lesson.status === 'locked' ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                  }`}
                  whileHover={lesson.status !== 'locked' ? { scale: 1.03, y: -2 } : {}}
                  whileTap={lesson.status !== 'locked' ? { scale: 0.98 } : {}}
                >
                  <p className="text-sm font-semibold font-display truncate">{lesson.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{lesson.description}</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                      Age {lesson.ageGroup}
                    </span>
                    {lesson.discussionStatus === 'completed' && (
                      <span className="text-xs px-1.5 py-0.5 rounded-full gradient-mint text-primary-foreground flex items-center gap-0.5">
                        <Check size={8} /> <Sparkles size={8} />
                      </span>
                    )}
                  </div>
                </motion.button>
              </div>

              {/* Node */}
              <div className="relative shrink-0">
                <motion.div
                  className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center border-2 ${config.bg} ${config.border}`}
                  animate={
                    lesson.status === 'available'
                      ? { scale: [1, 1.08, 1] }
                      : lesson.status === 'review'
                      ? { scale: [1, 1.04, 1] }
                      : {}
                  }
                  transition={
                    lesson.status === 'available' || lesson.status === 'review'
                      ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
                      : {}
                  }
                >
                  <span className="text-xl">{lesson.emoji}</span>
                  <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center ${config.bg} ${config.textColor}`}>
                    <Icon size={10} />
                  </div>
                </motion.div>

                {/* Discussion indicator dot */}
                {needsDiscussion && lesson.status !== 'locked' && (
                  <motion.div
                    className="absolute -top-1 -left-1 w-5 h-5 rounded-full gradient-sky flex items-center justify-center z-20"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <MessageCircle size={9} className="text-primary-foreground" />
                  </motion.div>
                )}
              </div>

              <div className="flex-1" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default JourneyPath;

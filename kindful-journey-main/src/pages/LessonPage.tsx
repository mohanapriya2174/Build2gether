import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Play, MessageCircle, Sparkles, Lock, Check } from "lucide-react";
import { lessons, lessonContents, lessonContent as fallbackContent } from "@/data/mockData";
import { useNavigate, useParams } from "react-router-dom";

const LessonPage = () => {
  const navigate = useNavigate();
  const { lessonId } = useParams();
  const id = lessonId ? parseInt(lessonId) : 4;
  const lesson = lessons.find(l => l.id === id) || lessons[3];
  const content = lessonContents[id] || fallbackContent;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [showRipple, setShowRipple] = useState(false);

  const discussionDone = lesson.discussionStatus === 'completed';

  const handlePlayClick = () => {
    if (videoRef.current) {
      if (videoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setVideoPlaying(!videoPlaying);
      setShowRipple(true);
      setTimeout(() => setShowRipple(false), 600);
    }
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <motion.div
        className="gradient-mint px-6 pt-12 pb-8 rounded-b-[2rem]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-lg mx-auto">
          <button onClick={() => navigate(-1)} className="text-primary-foreground mb-3 flex items-center gap-1 text-sm">
            <ArrowLeft size={16} /> Back
          </button>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{content.emoji}</span>
            <div className="text-primary-foreground">
              <h1 className="text-xl font-bold font-display">{content.title}</h1>
              <p className="text-sm opacity-90">Age {content.ageGroup}</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-lg mx-auto px-6 space-y-5 -mt-4">
        {/* 1️⃣ Video Lesson Card */}
        <motion.div
          className="rounded-2xl overflow-hidden border border-border/50 shadow-card relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.01 }}
          style={{
            background: "linear-gradient(135deg, hsl(var(--sky) / 0.1), hsl(var(--lavender) / 0.1))",
            boxShadow: "0 0 30px hsl(var(--sky) / 0.15), var(--shadow-card)",
          }}
        >
          <div className="relative aspect-video bg-foreground/5">
            <video
              ref={videoRef}
              src={lesson.videoUrl}
              className="w-full h-full object-cover"
              playsInline
              onPlay={() => setVideoPlaying(true)}
              onPause={() => setVideoPlaying(false)}
            />

            {/* Play overlay */}
            {!videoPlaying && (
              <motion.button
                onClick={handlePlayClick}
                className="absolute inset-0 flex items-center justify-center bg-foreground/20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.div
                  className="w-16 h-16 rounded-full gradient-sky flex items-center justify-center shadow-glow"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Play size={28} className="text-primary-foreground ml-1" />
                </motion.div>

                {/* Ripple */}
                <AnimatePresence>
                  {showRipple && (
                    <motion.div
                      className="absolute w-20 h-20 rounded-full border-2 border-primary-foreground/50"
                      initial={{ scale: 1, opacity: 0.8 }}
                      animate={{ scale: 2.5, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                    />
                  )}
                </AnimatePresence>
              </motion.button>
            )}

            {/* Title overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/60 to-transparent p-4">
              <p className="text-primary-foreground text-sm font-bold font-display">{content.title}</p>
              <p className="text-primary-foreground/80 text-xs">Video Lesson</p>
            </div>
          </div>
        </motion.div>

        {/* 2️⃣ Text Lesson Content Cards */}
        {content.steps.map((step, i) => (
          <motion.div
            key={i}
            className="glass rounded-2xl p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.12 }}
          >
            <div className="flex items-start gap-3">
              <motion.span
                className="text-3xl shrink-0"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              >
                {step.illustration}
              </motion.span>
              <div>
                <h3 className="text-sm font-bold font-display mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.content}</p>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Completion lock banner */}
        {!discussionDone && (
          <motion.div
            className="glass rounded-2xl p-4 border-l-4 border-peach flex items-center gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Lock size={18} className="text-muted-foreground shrink-0" />
            <div>
              <p className="text-sm font-semibold font-display">Complete discussion to finish lesson</p>
              <p className="text-xs text-muted-foreground">Share your thoughts to unlock completion</p>
            </div>
          </motion.div>
        )}

        {/* 3️⃣ Discussion Gate */}
        <motion.div
          className="text-center py-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <motion.button
            onClick={() => navigate(`/lesson/${id}/discussion`)}
            className={`inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold font-display text-sm ${
              discussionDone
                ? 'gradient-mint text-primary-foreground'
                : 'gradient-sky text-primary-foreground'
            }`}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            {discussionDone ? (
              <>
                <Check size={20} />
                Discussion Completed ✨
              </>
            ) : (
              <>
                <motion.div
                  className="relative"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <MessageCircle size={20} />
                  <Sparkles size={10} className="absolute -top-1 -right-1" />
                </motion.div>
                Start Discussion 💬
              </>
            )}
          </motion.button>
        </motion.div>

        {/* Completion celebration */}
        {discussionDone && (
          <motion.div
            className="glass rounded-2xl p-6 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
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
            <h2 className="text-lg font-bold font-display mb-1">Lesson Complete!</h2>
            <p className="text-sm text-muted-foreground mb-4">Amazing work on this lesson.</p>
            <motion.button
              onClick={() => navigate("/")}
              className="gradient-sky text-primary-foreground px-6 py-3 rounded-xl font-semibold font-display text-sm"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              🏠 Back to Journey
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default LessonPage;

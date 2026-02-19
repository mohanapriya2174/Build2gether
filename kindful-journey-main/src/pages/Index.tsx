import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingShapes from "@/components/FloatingShapes";
import StudentDashboard from "@/pages/StudentDashboard";
import TeacherDashboard from "@/pages/TeacherDashboard";
import ParentDashboard from "@/pages/ParentDashboard";
import AuthPage from "@/pages/Login"; // Combined login/register

const Index = () => {
  const [role, setRole] = useState<"student" | "teacher" | "parent" | null>(
    null,
  );

  // Show login/register page if not logged in
  if (!role) return <AuthPage onLogin={setRole} />;

  return (
    <div className="relative min-h-screen">
      <FloatingShapes />

      {/* Page Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={role}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {role === "student" && <StudentDashboard />}
          {role === "teacher" && <TeacherDashboard />}
          {role === "parent" && <ParentDashboard />}
        </motion.div>
      </AnimatePresence>

      {/* Bottom nav for student */}
      {role === "student" && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 bg-card/90 backdrop-blur-xl border-t border-border/50 px-4 py-3 z-50"
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="max-w-lg mx-auto flex justify-around">
            {[
              { icon: "🏠", label: "Home", path: "/" },
              { icon: "📖", label: "Lessons", path: "/lesson" },
              { icon: "🤖", label: "Chat", path: "/chatbot" },
              { icon: "📊", label: "Progress", path: "/progress" },
            ].map((item) => (
              <motion.button
                key={item.label}
                onClick={() => window.location.assign(item.path)}
                className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                whileTap={{ scale: 0.9 }}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-[10px] font-semibold">{item.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Index;

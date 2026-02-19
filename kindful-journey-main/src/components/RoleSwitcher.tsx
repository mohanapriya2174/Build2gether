import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Users } from "lucide-react";

export type Role = 'student' | 'teacher' | 'parent';

interface RoleSwitcherProps {
  currentRole: Role;
  onRoleChange: (role: Role) => void;
}

const roles = [
  { key: 'student' as Role, label: 'Student', icon: GraduationCap, emoji: '🎒' },
  { key: 'teacher' as Role, label: 'Teacher', icon: BookOpen, emoji: '👩‍🏫' },
  { key: 'parent' as Role, label: 'Parent', icon: Users, emoji: '👨‍👩‍👧' },
];

const RoleSwitcher = ({ currentRole, onRoleChange }: RoleSwitcherProps) => {
  return (
    <div className="flex gap-2 p-1.5 glass rounded-2xl">
      {roles.map((role) => (
        <motion.button
          key={role.key}
          onClick={() => onRoleChange(role.key)}
          className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold font-display transition-colors ${
            currentRole === role.key
              ? 'text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
          whileTap={{ scale: 0.95 }}
        >
          {currentRole === role.key && (
            <motion.div
              layoutId="roleIndicator"
              className="absolute inset-0 gradient-sky rounded-xl"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{role.emoji}</span>
          <span className="relative z-10 hidden sm:inline">{role.label}</span>
        </motion.button>
      ))}
    </div>
  );
};

export default RoleSwitcher;

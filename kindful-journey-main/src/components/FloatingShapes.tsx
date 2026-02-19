import { motion } from "framer-motion";

const shapes = [
  { size: 60, x: "10%", y: "20%", delay: 0, color: "sky" },
  { size: 40, x: "80%", y: "15%", delay: 1, color: "lavender" },
  { size: 50, x: "70%", y: "70%", delay: 0.5, color: "mint" },
  { size: 35, x: "20%", y: "80%", delay: 1.5, color: "peach" },
  { size: 45, x: "50%", y: "10%", delay: 0.8, color: "sunshine" },
  { size: 30, x: "90%", y: "50%", delay: 1.2, color: "soft-pink" },
];

const colorMap: Record<string, string> = {
  sky: "bg-sky/20",
  lavender: "bg-lavender/20",
  mint: "bg-mint/20",
  peach: "bg-peach/20",
  sunshine: "bg-sunshine/20",
  "soft-pink": "bg-soft-pink/20",
};

const FloatingShapes = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${colorMap[shape.color]} blur-xl`}
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            delay: shape.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default FloatingShapes;

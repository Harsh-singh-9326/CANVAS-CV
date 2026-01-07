import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HeroCharacterProps {
  template?: string;
}

const characters = {
  cyberpunk: { idle: "🤖", jump: "⚡", wave: "🎮", dance: "💜" },
  anime: { idle: "🐱", jump: "✨", wave: "🌸", dance: "💖" },
  minimal: { idle: "👻", jump: "💨", wave: "👋", dance: "🎵" },
  creative: { idle: "🎨", jump: "🚀", wave: "🖌️", dance: "🎭" },
  neon: { idle: "⚡", jump: "🔥", wave: "✨", dance: "💫" },
  retro: { idle: "👾", jump: "🕹️", wave: "📺", dance: "🎸" },
  professional: { idle: "💼", jump: "📈", wave: "👔", dance: "☕" },
  glass: { idle: "💎", jump: "✨", wave: "🌟", dance: "💫" },
};

type ActionType = "idle" | "jump" | "wave" | "dance";

export const HeroCharacter = ({ template = "minimal" }: HeroCharacterProps) => {
  const [action, setAction] = useState<ActionType>("idle");
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [showSpeech, setShowSpeech] = useState(false);

  const char = characters[template as keyof typeof characters] || characters.minimal;

  useEffect(() => {
    // Random actions
    const actionInterval = setInterval(() => {
      const actions: ActionType[] = ["jump", "wave", "dance", "idle"];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      setAction(randomAction);
      
      // Show speech bubble occasionally
      if (Math.random() > 0.7) {
        setShowSpeech(true);
        setTimeout(() => setShowSpeech(false), 2000);
      }

      // Reset to idle after action
      if (randomAction !== "idle") {
        setTimeout(() => setAction("idle"), 1500);
      }
    }, 3000);

    // Random position around hero button area
    const moveInterval = setInterval(() => {
      setPosition({
        x: (Math.random() - 0.5) * 60,
        y: (Math.random() - 0.5) * 30,
      });
    }, 5000);

    return () => {
      clearInterval(actionInterval);
      clearInterval(moveInterval);
    };
  }, []);

  const getActionAnimation = (): any => {
    switch (action) {
      case "jump":
        return {
          y: [0, -30, 0],
          rotate: [0, 10, -10, 0],
          transition: { duration: 0.6 },
        };
      case "wave":
        return {
          rotate: [0, 15, -15, 15, 0],
          transition: { duration: 0.8 },
        };
      case "dance":
        return {
          x: [0, 10, -10, 10, 0],
          rotate: [0, 5, -5, 5, 0],
          scale: [1, 1.1, 1],
          transition: { duration: 1 },
        };
      default:
        return {
          y: [0, -3, 0],
          transition: { duration: 2, repeat: Infinity },
        };
    }
  };

  const speeches = [
    "Hello! 👋",
    "Welcome!",
    "Nice to meet you!",
    "Click below! ↓",
    "Let's connect!",
  ];

  return (
    <motion.div
      className="absolute -top-16 right-0 z-20 pointer-events-none"
      animate={{ x: position.x, y: position.y }}
      transition={{ duration: 2, ease: "easeInOut" }}
    >
      {/* Speech bubble */}
      <AnimatePresence>
        {showSpeech && (
          <motion.div
            initial={{ opacity: 0, scale: 0, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 10 }}
            className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-black text-xs px-3 py-1.5 rounded-full shadow-lg"
          >
            {speeches[Math.floor(Math.random() * speeches.length)]}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Character */}
      <motion.div
        className="text-4xl filter drop-shadow-lg cursor-pointer select-none"
        animate={getActionAnimation()}
      >
        {char[action]}
      </motion.div>

      {/* Shadow */}
      <motion.div
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/20 rounded-full blur-sm"
        animate={{
          scale: action === "jump" ? [1, 0.5, 1] : 1,
          opacity: action === "jump" ? [0.3, 0.1, 0.3] : 0.3,
        }}
        transition={{ duration: 0.6 }}
      />
    </motion.div>
  );
};

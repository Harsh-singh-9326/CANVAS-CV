import { useEffect, useState, useRef } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

interface CursorCharacterProps {
  template?: string;
}

const characters = {
  cyberpunk: {
    body: "🤖",
    expressions: ["⚡", "💜", "🎮"],
  },
  anime: {
    body: "🐱",
    expressions: ["✨", "💖", "🌸"],
  },
  minimal: {
    body: "👻",
    expressions: ["•", "◦", "○"],
  },
  creative: {
    body: "🎨",
    expressions: ["🖌️", "🎭", "✏️"],
  },
};

export const CursorCharacter = ({ template = "minimal" }: CursorCharacterProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [expression, setExpression] = useState(0);
  const characterRef = useRef<HTMLDivElement>(null);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const rotate = useTransform(x, [-500, 500], [-15, 15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      x.set(e.clientX - 40);
      y.set(e.clientY - 40);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "A" || target.tagName === "BUTTON" || target.closest("a") || target.closest("button")) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    // Change expression periodically
    const interval = setInterval(() => {
      setExpression(prev => (prev + 1) % 3);
    }, 2000);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      clearInterval(interval);
    };
  }, [x, y]);

  const char = characters[template as keyof typeof characters] || characters.minimal;

  return (
    <motion.div
      ref={characterRef}
      className="fixed pointer-events-none z-[9999] select-none hidden md:block"
      style={{ x, y }}
    >
      <motion.div
        className="relative"
        animate={{
          scale: isHovering ? 1.3 : 1,
          y: isHovering ? -10 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        style={{ rotate }}
      >
        {/* Character Body */}
        <div className="text-4xl filter drop-shadow-lg">
          {char.body}
        </div>
        
        {/* Expression Bubble */}
        <motion.div
          className="absolute -top-6 -right-6 text-lg"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: isHovering ? 1 : 0.7,
            scale: isHovering ? 1.2 : 1,
          }}
          transition={{ duration: 0.2 }}
        >
          {char.expressions[expression]}
        </motion.div>

        {/* Sparkle trail effect */}
        {isHovering && (
          <>
            <motion.div
              className="absolute -left-4 top-0 text-sm"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1, 0.5], x: [-10, -20], y: [0, -20] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            >
              ✦
            </motion.div>
            <motion.div
              className="absolute -right-2 bottom-0 text-sm"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1, 0.5], x: [10, 20], y: [0, 10] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
            >
              ✦
            </motion.div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
};

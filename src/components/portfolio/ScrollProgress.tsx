import { motion, useScroll, useSpring } from "framer-motion";

interface ScrollProgressProps {
  gradient?: { from: string; to: string };
}

export const ScrollProgress = ({ gradient }: ScrollProgressProps) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const gradientFrom = gradient?.from || "#8b5cf6";
  const gradientTo = gradient?.to || "#6366f1";

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 z-[100] origin-left"
      style={{
        scaleX,
        background: `linear-gradient(90deg, ${gradientFrom}, ${gradientTo})`,
      }}
    />
  );
};

import { motion } from "framer-motion";
import { MousePointer2 } from "lucide-react";

interface CursorToggleProps {
  isEnabled: boolean;
  onToggle: () => void;
  themeMode?: "light" | "dark";
}

export const CursorToggle = ({ isEnabled, onToggle, themeMode = "dark" }: CursorToggleProps) => {
  const isDark = themeMode === "dark";

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onToggle}
      className={`fixed bottom-4 right-4 z-50 p-3 rounded-full backdrop-blur-md border transition-colors ${
        isDark
          ? "bg-black/40 border-white/20 text-white hover:bg-black/60"
          : "bg-white/80 border-black/10 text-gray-900 hover:bg-white"
      }`}
      title={isEnabled ? "Disable cursor buddy" : "Enable cursor buddy"}
    >
      {isEnabled ? (
        <MousePointer2 className="w-5 h-5" />
      ) : (
        <MousePointer2 className="w-5 h-5 opacity-50" />
      )}
    </motion.button>
  );
};

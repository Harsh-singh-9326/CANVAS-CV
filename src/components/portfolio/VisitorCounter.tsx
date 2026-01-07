import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface VisitorCounterProps {
  portfolioId: string;
  themeMode?: "light" | "dark";
}

export const VisitorCounter = ({ portfolioId, themeMode = "dark" }: VisitorCounterProps) => {
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    trackVisit();
  }, [portfolioId]);

  const trackVisit = async () => {
    // Use localStorage to prevent duplicate counts per session
    const visitKey = `visited_${portfolioId}`;
    const lastVisit = localStorage.getItem(visitKey);
    const now = Date.now();
    
    // Only count once per hour
    const shouldCount = !lastVisit || (now - parseInt(lastVisit)) > 3600000;

    try {
      // For now, we'll use a simple counter stored in the portfolio's theme_colors
      // This is a workaround since we don't have a dedicated visits table
      const { data: portfolio, error } = await supabase
        .from("portfolios")
        .select("theme_colors")
        .eq("id", portfolioId)
        .single();

      if (error) throw error;

      const currentColors = (portfolio?.theme_colors as any) || {};
      const currentCount = currentColors.visitCount || 0;

      if (shouldCount) {
        const newCount = currentCount + 1;
        await supabase
          .from("portfolios")
          .update({ 
            theme_colors: { ...currentColors, visitCount: newCount } 
          })
          .eq("id", portfolioId);
        
        localStorage.setItem(visitKey, now.toString());
        setCount(newCount);
      } else {
        setCount(currentCount);
      }
    } catch (error) {
      console.error("Error tracking visit:", error);
      setCount(0);
    } finally {
      setLoading(false);
    }
  };

  const isDark = themeMode === "dark";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`fixed bottom-4 left-4 z-40 flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border ${
        isDark
          ? "bg-black/40 border-white/20 text-white"
          : "bg-white/80 border-black/10 text-gray-900"
      }`}
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Eye className="w-4 h-4" />
      </motion.div>
      <span className="font-mono text-sm">
        {loading ? (
          <span className="animate-pulse">...</span>
        ) : (
          <motion.span
            key={count}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {count.toLocaleString()} {count === 1 ? "visit" : "visits"}
          </motion.span>
        )}
      </span>
    </motion.div>
  );
};

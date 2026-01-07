import { motion } from "framer-motion";
import { Share2, Twitter, Linkedin, Link2, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface SocialShareProps {
  url: string;
  title: string;
  themeMode?: "light" | "dark";
}

export const SocialShare = ({ url, title, themeMode = "dark" }: SocialShareProps) => {
  const [copied, setCopied] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const isLight = themeMode === "light";
  const bgColor = isLight ? "bg-white/90" : "bg-gray-900/90";
  const textColor = isLight ? "text-gray-800" : "text-white";
  const borderColor = isLight ? "border-gray-200" : "border-gray-700";

  const shareToTwitter = () => {
    const text = encodeURIComponent(`Check out ${title}'s portfolio!`);
    const shareUrl = encodeURIComponent(url);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${shareUrl}`, "_blank");
  };

  const shareToLinkedIn = () => {
    const shareUrl = encodeURIComponent(url);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, "_blank");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy link");
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.div
        initial={false}
        animate={{ scale: isOpen ? 1 : 0, opacity: isOpen ? 1 : 0 }}
        className={`absolute bottom-16 right-0 ${bgColor} backdrop-blur-sm rounded-2xl border ${borderColor} p-3 shadow-xl`}
        style={{ transformOrigin: "bottom right" }}
      >
        <div className="flex flex-col gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={shareToTwitter}
            className={`${textColor} justify-start gap-2`}
          >
            <Twitter className="w-4 h-4" />
            Twitter
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={shareToLinkedIn}
            className={`${textColor} justify-start gap-2`}
          >
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={copyLink}
            className={`${textColor} justify-start gap-2`}
          >
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Link2 className="w-4 h-4" />}
            {copied ? "Copied!" : "Copy Link"}
          </Button>
        </div>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-12 h-12 rounded-full ${bgColor} backdrop-blur-sm border ${borderColor} shadow-lg flex items-center justify-center ${textColor}`}
      >
        <Share2 className="w-5 h-5" />
      </motion.button>
    </div>
  );
};

import { useState } from "react";
import { X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function AnnouncementBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -48 }}
        animate={{ y: 0 }}
        exit={{ y: -48 }}
        className="relative z-[60] bg-primary text-primary-foreground"
      >
        <div className="container mx-auto px-4 py-2.5 flex items-center justify-center gap-3 text-sm font-medium">
          <span className="animate-pulse">🔥</span>
          <span>This website is for sale!</span>
          <a
            href="https://wa.link/14ho7n"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 transition-colors font-semibold text-xs"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Contact on WhatsApp
          </a>
          <button
            onClick={() => setVisible(false)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-primary-foreground/20 transition-colors"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

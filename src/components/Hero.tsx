import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { CONTENT_CONFIG } from "@/content";

type Props = {
  onOpen: () => void;
};

export function Hero({ onOpen }: Props) {
  const t = CONTENT_CONFIG.hero;
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-6 flex items-center gap-2 rounded-full border border-blush-deep/40 bg-white/60 px-5 py-2 text-xs uppercase tracking-[0.3em] text-rose backdrop-blur"
      >
        <Heart size={14} fill="currentColor" /> {t.eyebrow}
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-charcoal md:text-7xl"
      >
        {t.titleLine1}
        <br />
        <span className="italic text-rose" style={{ fontFamily: "var(--font-script)" }}>
          {t.titleLine2}
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg"
      >
        {t.subtitle}
      </motion.p>

      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.97 }}
        onClick={onOpen}
        className="mt-10 rounded-full bg-charcoal px-9 py-4 text-sm font-medium uppercase tracking-[0.25em] text-cream shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[0_25px_70px_-15px_oklch(0.72_0.14_12_/_0.5)]"
      >
        {t.ctaLabel}
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 text-xs uppercase tracking-[0.4em] text-muted-foreground"
      >
        {t.scrollHint}
      </motion.div>
    </section>
  );
}
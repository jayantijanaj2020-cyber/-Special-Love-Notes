import { useState, forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail } from "lucide-react";
import { CONTENT_CONFIG } from "@/content";

type Props = {
  initiallyOpen?: boolean;
};

export const Envelope = forwardRef<HTMLDivElement, Props>(function Envelope(
  { initiallyOpen = false },
  ref,
) {
  const [open, setOpen] = useState(initiallyOpen);
  const t = CONTENT_CONFIG.letter;

  return (
    <section ref={ref} className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.4em] text-rose">{t.eyebrow}</p>
        <h2 className="mb-12 text-4xl text-charcoal md:text-5xl">
          {t.sectionTitle}
        </h2>

        <div className="relative mx-auto h-[420px] w-full max-w-xl">
          <AnimatePresence mode="wait">
            {!open ? (
              <motion.button
                key="closed"
                onClick={() => setOpen(true)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -8, rotate: -1 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className="group absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-blush to-blush-deep shadow-[var(--shadow-soft)]"
                aria-label="Open letter"
              >
                <div
                  className="absolute inset-x-6 top-6 h-32 rounded-t-2xl border-2 border-white/60"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  }}
                />
                <Mail
                  size={56}
                  className="text-charcoal transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.2}
                />
                <span className="mt-6 rounded-full bg-charcoal px-6 py-2 text-xs uppercase tracking-[0.3em] text-cream">
                  {t.closedCta}
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="open"
                initial={{ opacity: 0, y: 40, rotateX: -20 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="absolute inset-0 overflow-hidden rounded-3xl bg-cream p-1 shadow-[var(--shadow-soft)]"
              >
                <div className="h-full overflow-y-auto rounded-[22px] bg-[oklch(0.99_0.008_60)] px-8 py-10 text-left md:px-12">
                  <h3
                    className="mb-6 text-center text-4xl text-rose md:text-5xl"
                    style={{ fontFamily: "var(--font-script)" }}
                  >
                    {t.heading}
                  </h3>
                  <div className="space-y-4 text-[15px] leading-relaxed text-charcoal/85">
                    {t.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                    <p
                      className="pt-4 text-right text-2xl text-rose"
                      style={{ fontFamily: "var(--font-script)" }}
                    >
                      {t.signoff}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
});
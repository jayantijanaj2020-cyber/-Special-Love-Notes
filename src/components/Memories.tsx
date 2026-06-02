import { motion } from "framer-motion";
import { CONTENT_CONFIG } from "@/content";

export function Memories() {
  const t = CONTENT_CONFIG.memories;
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.4em] text-rose">
            {t.eyebrow}
          </p>
          <h2 className="text-4xl text-charcoal md:text-5xl">{t.title}</h2>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 md:gap-8">
          {t.items.map((m, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -6, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
              className="group rounded-2xl bg-white p-3 shadow-[var(--shadow-card)] md:p-4"
              style={{ transformOrigin: "center" }}
            >
              <div className="overflow-hidden rounded-xl relative">
                <img
                  src={m.src}
                  alt={m.caption}
                  loading="lazy"
                  width={768}
                  height={768}
                  className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ filter: "saturate(0.92) contrast(1.05) sepia(0.06)" }}
                />
              </div>
              <figcaption className="mt-3 px-1 pb-1 text-center text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {m.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
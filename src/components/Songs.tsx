import { motion } from "framer-motion";
import { Music, Play } from "lucide-react";
import { CONTENT_CONFIG } from "@/content";

export function Songs() {
  const t = CONTENT_CONFIG.songs;
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.4em] text-rose">
            {t.eyebrow}
          </p>
          <h2 className="text-4xl text-charcoal md:text-5xl">{t.title}</h2>
        </div>

        <div className="grid gap-8 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl bg-white p-7 shadow-[var(--shadow-card)] md:col-span-3"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blush to-rose text-cream">
                <Music size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {t.playlistLabel}
                </p>
                <h3 className="text-lg text-charcoal">{t.playlistName}</h3>
              </div>
            </div>

            <ul className="divide-y divide-border">
              {t.tracks.map((s, i) => (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group flex items-center gap-4 py-3"
                >
                  <span className="w-6 text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <button
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-blush/60 text-charcoal opacity-0 transition group-hover:opacity-100"
                    aria-label={`Play ${s.title}`}
                  >
                    <Play size={12} fill="currentColor" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-charcoal">
                      {s.title}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {s.artist}
                    </p>
                  </div>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {s.duration}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col justify-center rounded-3xl bg-gradient-to-br from-blush/70 to-blush-deep/40 p-8 md:col-span-2"
          >
            <p className="mb-3 text-xs uppercase tracking-[0.4em] text-rose">
              {t.whyEyebrow}
            </p>
            <h3 className="mb-4 text-2xl text-charcoal">
              {t.whyTitle}
            </h3>
            {t.whyParagraphs.map((p, i) => (
              <p
                key={i}
                className={`text-sm leading-relaxed text-charcoal/75 ${i > 0 ? "mt-4" : ""}`}
              >
                {p}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
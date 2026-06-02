import { Heart } from "lucide-react";
import { CONTENT_CONFIG } from "@/content";

export function Footer() {
  const t = CONTENT_CONFIG.footer;
  return (
    <footer className="border-t border-border/60 px-6 py-16 text-center">
      <Heart
        size={20}
        className="mx-auto mb-4 text-rose"
        fill="currentColor"
      />
      <h3
        className="text-3xl text-charcoal md:text-4xl"
        style={{ fontFamily: "var(--font-script)" }}
      >
        {t.title}
      </h3>
      <p className="mt-3 text-xs uppercase tracking-[0.35em] text-muted-foreground">
        {t.subtitle}
      </p>
    </footer>
  );
}
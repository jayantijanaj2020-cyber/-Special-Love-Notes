import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Star } from "lucide-react";

const ICONS = [Heart, Sparkles, Star, Heart, Sparkles];

type Floater = {
  id: number;
  Icon: typeof Heart;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
};

const FLOATERS: Floater[] = Array.from({ length: 26 }).map((_, i) => ({
  id: i,
  Icon: ICONS[i % ICONS.length],
  left: (i * 53) % 100,
  top: (i * 37) % 100,
  size: 12 + ((i * 7) % 22),
  delay: (i % 8) * 0.4,
  duration: 6 + ((i * 3) % 7),
  opacity: 0.25 + ((i % 5) * 0.08),
}));

export function FloatingBackground() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {FLOATERS.map((f) => {
        const parallaxX = mouse.x * (f.size * 0.6);
        const parallaxY = mouse.y * (f.size * 0.6);
        return (
          <motion.div
            key={f.id}
            className="absolute text-rose"
            style={{
              left: `${f.left}%`,
              top: `${f.top}%`,
              opacity: f.opacity,
              transform: `translate(${parallaxX}px, ${parallaxY}px)`,
              transition: "transform 0.6s ease-out",
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 8, -8, 0],
            }}
            transition={{
              duration: f.duration,
              delay: f.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <f.Icon
              size={f.size}
              fill="currentColor"
              strokeWidth={1}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
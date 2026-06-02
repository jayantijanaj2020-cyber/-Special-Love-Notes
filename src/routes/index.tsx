import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { FloatingBackground } from "@/components/FloatingBackground";
import { Hero } from "@/components/Hero";
import { Envelope } from "@/components/Envelope";
import { Memories } from "@/components/Memories";
import { Songs } from "@/components/Songs";
import { Footer } from "@/components/Footer";
import { CONTENT_CONFIG } from "@/content";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: CONTENT_CONFIG.meta.title },
      {
        name: "description",
        content: CONTENT_CONFIG.meta.description,
      },
    ],
  }),
});

function Index() {
  const letterRef = useRef<HTMLDivElement>(null);

  const scrollToLetter = () => {
    letterRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="relative">
      <FloatingBackground />
      <Hero onOpen={scrollToLetter} />
      <Envelope ref={letterRef} />
      <Memories />
      <Songs />
      <Footer />
    </main>
  );
}

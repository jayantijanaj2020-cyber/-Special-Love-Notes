import love1 from "@/assets/love-1.jpg";
import love2 from "@/assets/love-2.jpg";
import love3 from "@/assets/love-3.jpg";
import love4 from "@/assets/love-4.jpg";
import love5 from "@/assets/love-5.jpg";
import love6 from "@/assets/love-6.jpg";

/**
 * 💌 CONTENT_CONFIG — single source of truth.
 * Edit any text or image URL here and the entire site updates.
 */
export const CONTENT_CONFIG = {
  meta: {
    title: "A Special Message For My Love",
    description:
      "A handcrafted Valentine's letter, scrapbook of memories, and shared playlist — built with love.",
  },

  hero: {
    eyebrow: "Happy Valentine's Day",
    titleLine1: "A Special Message",
    titleLine2: "for my love",
    subtitle:
      "A little corner of the internet built just for you — full of memories, songs, and everything I've been meaning to say.",
    ctaLabel: "Open Your Love Letter",
    scrollHint: "scroll for more ↓",
  },

  letter: {
    eyebrow: "A Letter",
    sectionTitle: "From me, to you.",
    closedCta: "Click to open",
    heading: "To My Love,",
    paragraphs: [
      "I've been trying to find the right words for days, and honestly — there are too many. So I'll just start here: thank you. For every late-night talk, every quiet morning, every time you knew exactly what I needed before I did.",
      "Loving you has been the soft, certain thing in my life. You make ordinary days feel like scenes from a film I never want to end — golden hour in the kitchen, the radio low, your laugh in the next room.",
      "Today is yours. I hope it feels as warm as you've made mine feel for as long as I can remember. I hope this year is gentle with you, and bold for you, in all the right ways.",
      "You are the best part of every day. Happy Valentine's Day, my love.",
    ],
    signoff: "— Always yours",
  },

  memories: {
    eyebrow: "Scrapbook",
    title: "Our Memories",
    items: [
      { src: love1, caption: "The night the sky turned pink for us." },
      { src: love2, caption: "Dancing under string lights." },
      { src: love3, caption: "Two coffees, one quiet morning." },
      { src: love4, caption: "Kitchen, golden hour, your favorite song." },
      { src: love5, caption: "One rose. A thousand reasons." },
      { src: love6, caption: "Long drives, no destination." },
    ],
  },

  songs: {
    eyebrow: "Soundtrack",
    title: "Our Songs",
    playlistLabel: "Playlist",
    playlistName: "For You, My Love",
    tracks: [
      { title: "Lover", artist: "Taylor Swift", duration: "3:41" },
      { title: "The Night We Met", artist: "Lord Huron", duration: "3:28" },
      { title: "Cherry Wine", artist: "Hozier", duration: "4:01" },
      { title: "Lucky", artist: "Jason Mraz & Colbie Caillat", duration: "3:12" },
      { title: "Vienna", artist: "Billy Joel", duration: "3:34" },
      { title: "Slow Dancing in the Dark", artist: "Joji", duration: "3:30" },
    ],
    whyEyebrow: "Why these songs?",
    whyTitle: "Every track is a memory.",
    whyParagraphs: [
      "Lover was the one we hummed on repeat that summer. Cherry Wine played the night you said it back. Vienna — because you've always been a few steps ahead, even when you didn't know it.",
      "Press play. You'll hear what I mean.",
    ],
  },

  footer: {
    title: "Forever & Always",
    subtitle: "Happy Valentine's Day, my love — here's to all the years ahead.",
  },
} as const;
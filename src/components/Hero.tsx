import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Clock,
  Command,
  Copy,
  Github,
  Linkedin,
  MapPin,
  Music,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "../data/portfolio";

interface HeroProps {
  onOpenCommand: () => void;
  shuffleSignal: number;
}

interface FloatingSpark {
  id: number;
  x: number;
  y: number;
  emoji: string;
}

const SPARK_EMOJIS = ["✨", "🎲", "🏓", "🎻", "🎶", "🇰🇷", "🇯🇵"];

export function Hero({ onOpenCommand, shuffleSignal }: HeroProps) {
  const [factIndex, setFactIndex] = useState(0);
  const [shuffleCount, setShuffleCount] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [chicagoTime, setChicagoTime] = useState("");
  const [sparks, setSparks] = useState<FloatingSpark[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);

  // Pointer 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 240,
    damping: 22,
  });

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: PROFILE.timezone,
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setChicagoTime(formatted);
      } catch {
        setChicagoTime("Chicago");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const cycleFact = () => {
    setShuffleCount((c) => c + 1);
    setFactIndex((i) => (i + 1) % PROFILE.quickFacts.length);

    const newSparks: FloatingSpark[] = Array.from({ length: 4 }, (_, idx) => ({
      id: Date.now() + idx,
      x: (Math.random() - 0.5) * 180,
      y: -45 - Math.random() * 75,
      emoji: SPARK_EMOJIS[(shuffleCount + idx) % SPARK_EMOJIS.length],
    }));

    setSparks((prev) => [...prev.slice(-6), ...newSparks]);
    setTimeout(() => {
      setSparks((prev) => prev.filter((s) => !newSparks.some((n) => n.id === s.id)));
    }, 950);
  };

  useEffect(() => {
    if (shuffleSignal > 0) {
      cycleFact();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shuffleSignal]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(px);
    mouseY.set(py);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col justify-center overflow-hidden pt-28 pb-24 sm:pt-32 sm:pb-28"
    >
      {/* Subtle Engineering Dot Grid */}
      <div className="absolute inset-0 bg-dot-grid opacity-70 pointer-events-none" />

      {/* Atmospheric Color Glows */}
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[56rem] h-[28rem] rounded-full bg-gradient-to-tr from-blue-400/20 via-sky-300/15 to-orange-300/20 dark:from-blue-600/18 dark:via-indigo-500/12 dark:to-orange-500/12 blur-3xl pointer-events-none"
      />

      {/* Chicago Skyline Silhouette Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 sm:h-60 md:h-72 pointer-events-none overflow-hidden select-none"
      >
        <img
          src="/images/chicago_skyline.png"
          alt=""
          className="w-full h-full object-cover object-bottom opacity-35 dark:opacity-20 dark:invert dark:hue-rotate-180 skyline-mask transition-all duration-500"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#faf9f6] dark:from-[#0b0f17] to-transparent" />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-5xl w-full mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Status & Chicago Clock Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/85 dark:bg-[#131a26]/85 border border-zinc-200/80 dark:border-white/10 shadow-sm backdrop-blur-md text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-6"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="font-semibold text-zinc-900 dark:text-white">
                  {PROFILE.team} @ {PROFILE.company}
                </span>
              </span>
              <span className="text-zinc-300 dark:text-zinc-600">•</span>
              <span className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-400">
                <MapPin className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                {PROFILE.location}
              </span>
              {chicagoTime && (
                <>
                  <span className="hidden sm:inline text-zinc-300 dark:text-zinc-600">•</span>
                  <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    <Clock className="w-3 h-3" />
                    {chicagoTime} CST
                  </span>
                </>
              )}
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="font-display font-extrabold tracking-tight text-4xl sm:text-5xl md:text-[3.5rem] leading-[1.08] text-zinc-950 dark:text-white"
            >
              Hi, I&apos;m{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-orange-500 dark:from-blue-400 dark:via-sky-300 dark:to-orange-400 bg-clip-text text-transparent">
                  Henry Woo
                </span>
              </span>
              .
              <span className="block mt-2 font-serif italic font-normal text-3xl sm:text-4xl md:text-[2.75rem] text-zinc-700 dark:text-zinc-300 leading-tight">
                Engineer, maker &amp; curious tinkerer.
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-5 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed"
            >
              {PROFILE.subheadline}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-medium text-sm shadow-md shadow-zinc-900/10 hover:bg-blue-600 dark:hover:bg-blue-400 dark:hover:text-zinc-950 transition-colors"
              >
                Explore Projects
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/90 dark:bg-[#131a26]/90 border border-zinc-200 dark:border-white/12 text-zinc-800 dark:text-zinc-200 font-medium text-sm hover:border-blue-400 dark:hover:border-blue-400/60 transition-all cursor-pointer shadow-sm"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Copied email!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Social Links & Command Hint */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <a
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white bg-zinc-900/[0.04] dark:bg-white/[0.05] hover:bg-zinc-900/[0.08] dark:hover:bg-white/10 transition-colors"
                aria-label="GitHub profile"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 bg-zinc-900/[0.04] dark:bg-white/[0.05] hover:bg-blue-500/10 transition-colors"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LinkedIn
              </a>
              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
              >
                <Command className="w-3 h-3" />
                <span>Press ⌘K to jump anywhere</span>
              </button>
            </motion.div>
          </div>

          {/* Right Interactive Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, type: "spring", stiffness: 120 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
            style={{ perspective: 1000 }}
          >
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onClick={cycleFact}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              whileTap={{ scale: 0.98 }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  cycleFact();
                }
              }}
              aria-label="Henry Woo portrait card — click to cycle fun facts"
              className="relative group w-full max-w-[345px] rounded-[2rem] bento-card p-5 cursor-pointer select-none transition-shadow hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/15"
            >
              {/* Soft Ambient Glow */}
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full bg-gradient-to-br from-blue-400/18 via-sky-300/15 to-orange-300/18 dark:from-blue-400/20 dark:via-indigo-400/15 dark:to-orange-400/15 blur-2xl pointer-events-none"
              />

              {/* Floating Emoji Sparks on Click */}
              <div className="pointer-events-none absolute inset-0 overflow-visible flex items-center justify-center z-20">
                <AnimatePresence>
                  {sparks.map((spark) => (
                    <motion.span
                      key={spark.id}
                      initial={{ opacity: 1, x: 0, y: 0, scale: 0.6 }}
                      animate={{ opacity: 0, x: spark.x, y: spark.y, scale: 1.25 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.85, ease: "easeOut" }}
                      className="absolute text-lg"
                    >
                      {spark.emoji}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>

              {/* Portrait Frame */}
              <div className="relative z-10 overflow-hidden rounded-[1.5rem] aspect-square bg-zinc-100 dark:bg-zinc-900 ring-1 ring-zinc-900/10 dark:ring-white/12 shadow-inner">
                <img
                  src={PROFILE.photo}
                  alt="Henry Woo"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

                {/* Floating Interactive Fact Pill over bottom of portrait */}
                <div className="absolute inset-x-3 bottom-3 flex justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={factIndex}
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 dark:bg-zinc-900/90 border border-white/40 dark:border-white/15 shadow-lg backdrop-blur-md text-xs font-medium text-zinc-900 dark:text-zinc-100"
                    >
                      <span>{PROFILE.quickFacts[factIndex]}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Highlight Badges Row */}
              <div className="relative z-10 mt-4 flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-blue-500/10 text-blue-700 dark:text-blue-300">
                  <Sparkles className="w-3 h-3" />
                  AI Overviews
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-violet-500/10 text-violet-700 dark:text-violet-300">
                  <Music className="w-3 h-3" />
                  Piano & Violin
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-orange-500/10 text-orange-700 dark:text-orange-300">
                  Fusion 360
                </span>
              </div>

              {/* Micro-caption Footer */}
              <div className="relative z-10 mt-3 pt-3 border-t border-zinc-200/70 dark:border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                <span>UIUC CS · Chicago, IL</span>
                <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform">
                  <Shuffle className="w-3 h-3" />
                  {shuffleCount === 0 ? "Tap for more" : `${factIndex + 1}/${PROFILE.quickFacts.length}`}
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-14 sm:mt-16 flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <span>scroll to explore</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="p-2 rounded-full bg-white/80 dark:bg-[#131a26]/80 border border-zinc-200/80 dark:border-white/10 shadow-sm"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

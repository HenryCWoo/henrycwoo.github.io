import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Box,
  Check,
  Copy,
  Gamepad2,
  Layers,
  Mail,
  MapPin,
  Music,
  Plane,
  Sparkles,
  Trophy,
  Wrench,
} from "lucide-react";
import {
  ARTS_CULTURE,
  GAMING_INTERESTS,
  PROFILE,
  SKILL_GROUPS,
  SPORTS,
  TRAVEL_SPOTS,
} from "../data/portfolio";

interface AboutBentoProps {
  onSelectSkill: (skill: string) => void;
}

type PrintMode = "wireframe" | "fine" | "draft";

const PRINT_MODES: Record<
  PrintMode,
  { label: string; layer: string; lines: number; strokeDash?: string; time: string }
> = {
  wireframe: {
    label: "Fusion 360",
    layer: "Fusion 360 · Parametric CAD",
    lines: 0,
    strokeDash: "4 3",
    time: "CAD",
  },
  fine: {
    label: "0.16mm Fine",
    layer: "0.16 mm · Functional PLA+",
    lines: 9,
    time: "2h 14m",
  },
  draft: {
    label: "0.28mm Draft",
    layer: "0.28 mm · Rapid Prototype",
    lines: 5,
    time: "0h 48m",
  },
};

export function AboutBento({ onSelectSkill }: AboutBentoProps) {
  const [selectedSport, setSelectedSport] = useState(0);
  const [selectedSpot, setSelectedSpot] = useState(0);
  const [selectedGame, setSelectedGame] = useState(0);
  const [selectedArt, setSelectedArt] = useState(0);
  const [printMode, setPrintMode] = useState<PrintMode>("wireframe");
  const [copied, setCopied] = useState(false);

  const activeSport = SPORTS[selectedSport];
  const activeSpot = TRAVEL_SPOTS[selectedSpot];
  const activeGame = GAMING_INTERESTS[selectedGame];
  const activeArt = ARTS_CULTURE[selectedArt];
  const activePrint = PRINT_MODES[printMode];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            About &amp; Off the Clock
          </span>
          <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-950 dark:text-white">
            A little more about me.
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: Personal Story + Headshot (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="md:col-span-7 bento-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-4 mb-5">
                <div className="relative shrink-0">
                  <img
                    src={PROFILE.photo}
                    alt="Henry Woo"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-2 ring-blue-500/20 dark:ring-blue-400/25 shadow-md"
                  />
                  <span
                    className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-md bg-orange-500 text-white text-[10px] font-mono font-bold shadow"
                    title="University of Illinois Urbana-Champaign"
                  >
                    ILLINI
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-zinc-950 dark:text-white">
                    {PROFILE.name}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {PROFILE.role} · {PROFILE.team} @ {PROFILE.company}
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    <MapPin className="w-3 h-3 text-blue-500" />
                    Chicago, Illinois
                  </p>
                </div>
              </div>

              <div className="space-y-3.5 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Contact Strip */}
            <div className="mt-6 pt-5 border-t border-zinc-200/70 dark:border-white/10 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-sm"
              >
                <Mail className="w-3.5 h-3.5" />
                Say Hello
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-zinc-100 hover:bg-zinc-200/80 dark:bg-white/8 dark:hover:bg-white/12 text-zinc-700 dark:text-zinc-200 text-xs font-mono transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-400" />
                    {PROFILE.email}
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Card 2: Interactive Fusion 360 & 3D Printing Card (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="md:col-span-5 bento-card bg-cad-grid rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-600 dark:text-blue-400">
                  <Box className="w-3.5 h-3.5" />
                  Fusion 360 &amp; 3D Printing
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300">
                  {activePrint.time}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-zinc-950 dark:text-white">
                Fun &amp; functional 3D prints
              </h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Designing parametric models in Fusion 360—from practical mounts and organizers to custom gifts.
              </p>

              {/* Interactive Isometric Print Preview */}
              <div className="my-5 flex items-center justify-center">
                <div className="relative w-36 h-32 flex items-center justify-center">
                  <svg
                    viewBox="0 0 140 120"
                    className="w-full h-full overflow-visible"
                    aria-label={`3D model preview in ${activePrint.label} mode`}
                  >
                    <polygon
                      points="70,108 128,84 70,60 12,84"
                      className="fill-blue-500/10 dark:fill-blue-400/10 stroke-blue-500/35 dark:stroke-blue-400/35"
                      strokeWidth="1.2"
                    />
                    <motion.g
                      animate={{ y: printMode === "wireframe" ? -4 : 0 }}
                      transition={{ type: "spring", stiffness: 220, damping: 18 }}
                    >
                      <polygon
                        points="70,22 106,38 70,54 34,38"
                        className={
                          printMode === "wireframe"
                            ? "fill-blue-500/5 stroke-blue-600 dark:stroke-blue-400"
                            : "fill-blue-500/20 dark:fill-blue-400/25 stroke-blue-600 dark:stroke-blue-400"
                        }
                        strokeWidth="1.6"
                        strokeDasharray={activePrint.strokeDash}
                      />
                      <polygon
                        points="34,38 70,54 70,92 34,76"
                        className={
                          printMode === "wireframe"
                            ? "fill-transparent stroke-blue-600/80 dark:stroke-blue-400/80"
                            : "fill-blue-600/25 dark:fill-blue-500/30 stroke-blue-600 dark:stroke-blue-400"
                        }
                        strokeWidth="1.6"
                        strokeDasharray={activePrint.strokeDash}
                      />
                      <polygon
                        points="70,54 106,38 106,76 70,92"
                        className={
                          printMode === "wireframe"
                            ? "fill-transparent stroke-orange-500/85 dark:stroke-orange-400/85"
                            : "fill-orange-500/20 dark:fill-orange-400/25 stroke-orange-500 dark:stroke-orange-400"
                        }
                        strokeWidth="1.6"
                        strokeDasharray={activePrint.strokeDash}
                      />
                      {activePrint.lines > 0 &&
                        Array.from({ length: activePrint.lines }).map((_, i) => {
                          const t = (i + 1) / (activePrint.lines + 1);
                          const yL1 = 38 + t * 38;
                          const yMid = 54 + t * 38;
                          const yR1 = 38 + t * 38;
                          return (
                            <g key={i} className="opacity-55">
                              <line
                                x1="34"
                                y1={yL1}
                                x2="70"
                                y2={yMid}
                                className="stroke-blue-700 dark:stroke-blue-300"
                                strokeWidth="0.9"
                              />
                              <line
                                x1="70"
                                y1={yMid}
                                x2="106"
                                y2={yR1}
                                className="stroke-orange-600 dark:stroke-orange-300"
                                strokeWidth="0.9"
                              />
                            </g>
                          );
                        })}
                      {printMode === "wireframe" &&
                        [
                          [70, 22],
                          [106, 38],
                          [70, 54],
                          [34, 38],
                          [34, 76],
                          [70, 92],
                          [106, 76],
                        ].map(([cx, cy], idx) => (
                          <circle
                            key={idx}
                            cx={cx}
                            cy={cy}
                            r="2.8"
                            className="fill-orange-500 dark:fill-amber-400"
                          />
                        ))}
                    </motion.g>
                  </svg>
                </div>
              </div>
            </div>

            {/* Mode Switcher */}
            <div>
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-2">
                <span className="inline-flex items-center gap-1">
                  <Layers className="w-3 h-3" />
                  {activePrint.layer}
                </span>
                <span>interactive</span>
              </div>
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-zinc-900/[0.05] dark:bg-white/[0.06]">
                {(["wireframe", "fine", "draft"] as PrintMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setPrintMode(mode)}
                    className={`px-2 py-1.5 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                      printMode === mode
                        ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    {mode === "wireframe" ? "Fusion 360" : mode === "fine" ? "0.16mm" : "0.28mm"}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 3: Competitive Gaming & Game Nights (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-6 bento-card rounded-3xl p-6 flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-amber-600 dark:text-amber-400">
                <Gamepad2 className="w-3.5 h-3.5" />
                Games &amp; Strategy
              </span>
              <h3 className="mt-2 font-display font-bold text-lg text-zinc-950 dark:text-white">
                Game nights with friends
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {GAMING_INTERESTS.map((item, idx) => {
                  const active = idx === selectedGame;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setSelectedGame(idx)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? "bg-amber-500 text-white shadow-sm shadow-amber-500/25"
                          : "bg-zinc-100 dark:bg-white/8 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/80 dark:hover:bg-white/14"
                      }`}
                    >
                      <span>{item.emoji}</span>
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeGame.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-5 p-4 rounded-2xl bg-amber-50/75 dark:bg-amber-500/10 border border-amber-200/70 dark:border-amber-400/20"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-semibold text-sm text-zinc-950 dark:text-white">
                    {activeGame.emoji} {activeGame.name}
                  </span>
                  <span className="text-[11px] font-mono text-amber-700 dark:text-amber-300">
                    {activeGame.vibe}
                  </span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {activeGame.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Card 4: Music, Dance & Live Shows (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="md:col-span-6 bento-card rounded-3xl p-6 flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-violet-600 dark:text-violet-400">
                <Music className="w-3.5 h-3.5" />
                Music, Dance &amp; Live Sets
              </span>
              <h3 className="mt-2 font-display font-bold text-lg text-zinc-950 dark:text-white">
                Strings, keys &amp; festival weekends
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {ARTS_CULTURE.map((item, idx) => {
                  const active = idx === selectedArt;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setSelectedArt(idx)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? "bg-violet-600 text-white shadow-sm shadow-violet-600/25"
                          : "bg-zinc-100 dark:bg-white/8 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/80 dark:hover:bg-white/14"
                      }`}
                    >
                      <span>{item.emoji}</span>
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeArt.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-5 p-4 rounded-2xl bg-violet-50/70 dark:bg-violet-500/10 border border-violet-200/70 dark:border-violet-400/20"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-semibold text-sm text-zinc-950 dark:text-white">
                    {activeArt.emoji} {activeArt.name}
                  </span>
                  <span className="text-[11px] font-mono text-violet-700 dark:text-violet-300">
                    {activeArt.vibe}
                  </span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {activeArt.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Card 5: Sports & Movement (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="md:col-span-6 bento-card rounded-3xl p-6 flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-orange-600 dark:text-orange-400">
                <Trophy className="w-3.5 h-3.5" />
                Courts &amp; Fairways
              </span>
              <h3 className="mt-2 font-display font-bold text-lg text-zinc-950 dark:text-white">
                Staying active between builds
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {SPORTS.map((sport, idx) => {
                  const active = idx === selectedSport;
                  return (
                    <button
                      key={sport.name}
                      type="button"
                      onClick={() => setSelectedSport(idx)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? "bg-orange-500 text-white shadow-sm shadow-orange-500/25"
                          : "bg-zinc-100 dark:bg-white/8 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/80 dark:hover:bg-white/14"
                      }`}
                    >
                      <span>{sport.emoji}</span>
                      <span>{sport.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSport.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-5 p-4 rounded-2xl bg-orange-50/70 dark:bg-orange-500/10 border border-orange-200/60 dark:border-orange-400/15"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-semibold text-sm text-zinc-950 dark:text-white">
                    {activeSport.emoji} {activeSport.name}
                  </span>
                  <span className="text-[11px] font-mono text-orange-700 dark:text-orange-300">
                    {activeSport.vibe}
                  </span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {activeSport.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Card 6: Korea & Japan Food Travels (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="md:col-span-6 bento-card rounded-3xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  <Plane className="w-3.5 h-3.5" />
                  Food-First Travels
                </span>
                <span className="font-mono text-[11px] text-zinc-400">ORD ✈ ICN / HND</span>
              </div>
              <h3 className="mt-2 font-display font-bold text-lg text-zinc-950 dark:text-white">
                Traveling to Korea &amp; Japan
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {TRAVEL_SPOTS.map((spot, idx) => {
                  const active = idx === selectedSpot;
                  return (
                    <button
                      key={spot.city}
                      type="button"
                      onClick={() => setSelectedSpot(idx)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 shadow-sm"
                          : "bg-zinc-100 dark:bg-white/8 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/80 dark:hover:bg-white/14"
                      }`}
                    >
                      <span>{spot.flag}</span>
                      <span>{spot.city}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpot.city}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-5 p-4 rounded-2xl bg-zinc-50 dark:bg-white/[0.04] border border-zinc-200/80 dark:border-white/10"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-semibold text-sm text-zinc-950 dark:text-white">
                    {activeSpot.flag} {activeSpot.city}, {activeSpot.country}
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                    {activeSpot.dish}
                  </span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {activeSpot.note}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Card 7: Interactive Skills & Toolkit (12 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="md:col-span-12 bento-card rounded-3xl p-6 sm:p-7"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-600 dark:text-blue-400">
                  <Wrench className="w-3.5 h-3.5" />
                  Toolkit &amp; Technologies
                </span>
                <h3 className="mt-1 font-display font-bold text-lg text-zinc-950 dark:text-white">
                  What I build with
                </h3>
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                Click any skill to filter matching projects ↓
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SKILL_GROUPS.map((group) => (
                <div key={group.label}>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2.5">
                    {group.label}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => onSelectSkill(skill)}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-zinc-100/90 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-200 border border-zinc-200/70 dark:border-white/8 hover:border-blue-400 dark:hover:border-blue-400/60 hover:bg-blue-50 dark:hover:bg-blue-500/15 hover:text-blue-700 dark:hover:text-blue-300 transition-all cursor-pointer"
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

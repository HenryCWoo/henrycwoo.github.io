import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Code2,
  Copy,
  Github,
  Home,
  Linkedin,
  Moon,
  Search,
  Shuffle,
  Sparkles,
  Sun,
  User,
} from "lucide-react";
import { PROFILE, PROJECTS, type ProjectItem } from "../data/portfolio";
import type { Theme } from "../hooks/useTheme";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  onShuffleFact: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

interface CommandEntry {
  id: string;
  group: "Navigate" | "Actions" | "Projects";
  label: string;
  subtitle?: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onShuffleFact,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollTo = (id: string) => {
    onClose();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  const entries: CommandEntry[] = useMemo(
    () => [
      {
        id: "nav-home",
        group: "Navigate",
        label: "Home",
        subtitle: "Back to top · AI Overviews @ Google",
        keywords: "home top hero chicago ai overviews google",
        icon: <Home className="w-4 h-4" />,
        run: () => scrollTo("home"),
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "About & Off the Clock",
        subtitle: "Fusion 360, sports, music, game nights, Korea & Japan",
        keywords:
          "about bio cad fusion 360 3d print pickleball badminton golf volleyball korea japan piano violin dance poker board games video games concerts festivals skills",
        icon: <User className="w-4 h-4" />,
        run: () => scrollTo("about"),
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: "Experience & Education",
        subtitle: "Google AI Overviews, Sandia, UIUC CS, awards",
        keywords: "experience resume work google ai overviews sandia uiuc education jane street",
        icon: <Briefcase className="w-4 h-4" />,
        run: () => scrollTo("experience"),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Projects & Experiments",
        subtitle: "Browse all 11 projects",
        keywords: "projects portfolio demos github",
        icon: <Code2 className="w-4 h-4" />,
        run: () => scrollTo("projects"),
      },
      {
        id: "act-theme",
        group: "Actions",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
        subtitle: "Toggle visual theme",
        keywords: "theme dark light mode appearance",
        icon: theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "act-shuffle",
        group: "Actions",
        label: "Shuffle a Fun Fact",
        subtitle: "Cycle highlights on Henry's portrait card",
        keywords: "shuffle fun fact fusion 360 music easter egg",
        icon: <Shuffle className="w-4 h-4" />,
        run: () => {
          onClose();
          document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
          setTimeout(onShuffleFact, 250);
        },
      },
      {
        id: "act-email",
        group: "Actions",
        label: "Copy Email Address",
        subtitle: PROFILE.email,
        keywords: "email contact mail copy",
        icon: <Copy className="w-4 h-4" />,
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          onClose();
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub",
        subtitle: "github.com/HenryCWoo",
        keywords: "github code repos social",
        icon: <Github className="w-4 h-4" />,
        run: () => {
          window.open(PROFILE.social.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Open LinkedIn",
        subtitle: "linkedin.com/in/henrycwoo",
        keywords: "linkedin profile social",
        icon: <Linkedin className="w-4 h-4" />,
        run: () => {
          window.open(PROFILE.social.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      ...PROJECTS.map((project): CommandEntry => ({
        id: `proj-${project.id}`,
        group: "Projects",
        label: project.title,
        subtitle: project.tags.slice(0, 3).join(" · "),
        keywords: `${project.title} ${project.category} ${project.tags.join(" ")} ${project.shortDesc}`.toLowerCase(),
        icon: <Sparkles className="w-4 h-4" />,
        run: () => {
          onClose();
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
          setTimeout(() => onSelectProject(project), 180);
        },
      })),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.includes(q) ||
        (item.subtitle?.toLowerCase().includes(q) ?? false)
    );
  }, [entries, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    setTimeout(() => inputRef.current?.focus(), 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].run();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIdx, onClose]);

  const groups: Array<CommandEntry["group"]> = ["Navigate", "Actions", "Projects"];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-zinc-950/55 dark:bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#131a26] border border-zinc-200/80 dark:border-white/12 shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200/70 dark:border-white/10">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, or action..."
                className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none"
              />
              <kbd className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-white/10 text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                  No matches for &ldquo;{query}&rdquo;
                </p>
              ) : (
                groups.map((groupName) => {
                  const groupItems = filtered.filter((item) => item.group === groupName);
                  if (!groupItems.length) return null;
                  return (
                    <div key={groupName} className="mb-2 last:mb-0">
                      <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                        {groupName}
                      </div>
                      {groupItems.map((item) => {
                        const globalIdx = filtered.indexOf(item);
                        const isActive = globalIdx === activeIdx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIdx(globalIdx)}
                            onClick={item.run}
                            className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                              isActive
                                ? "bg-blue-500/12 text-blue-700 dark:text-blue-300"
                                : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={
                                  isActive
                                    ? "text-blue-600 dark:text-blue-400"
                                    : "text-zinc-400"
                                }
                              >
                                {item.icon}
                              </span>
                              <div className="min-w-0">
                                <div className="text-sm font-medium truncate">
                                  {item.label}
                                </div>
                                {item.subtitle && (
                                  <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                                    {item.subtitle}
                                  </div>
                                )}
                              </div>
                            </div>
                            {isActive && (
                              <ArrowRight className="w-3.5 h-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 border-t border-zinc-200/70 dark:border-white/10 bg-zinc-50/80 dark:bg-white/[0.02] flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
              <span>↑↓ navigate · ↵ select</span>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

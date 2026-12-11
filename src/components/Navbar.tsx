import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import type { Theme } from "../hooks/useTheme";

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
}

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];

export function Navbar({ theme, onToggleTheme, onOpenCommand }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 180;
      let current = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none px-4 pt-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        {/* Brand Pill */}
        <motion.button
          type="button"
          onClick={() => scrollTo("home")}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`pointer-events-auto flex items-center gap-2.5 pl-2 pr-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
            scrolled
              ? "bg-white/85 dark:bg-[#131a26]/85 border border-zinc-200/80 dark:border-white/10 shadow-lg shadow-zinc-900/5 dark:shadow-black/30 backdrop-blur-xl"
              : "bg-white/60 dark:bg-[#131a26]/60 border border-zinc-200/50 dark:border-white/10 backdrop-blur-md"
          }`}
          aria-label="Scroll to top"
        >
          <img
            src={PROFILE.photo}
            alt="Henry Woo"
            className="w-6 h-6 rounded-full object-cover ring-1 ring-zinc-900/10 dark:ring-white/20"
          />
          <span className="font-display font-bold text-sm tracking-tight text-zinc-900 dark:text-zinc-100">
            henry<span className="text-blue-600 dark:text-blue-400">.woo</span>
          </span>
        </motion.button>

        {/* Desktop Pill Nav */}
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto hidden md:flex items-center gap-1 p-1.5 rounded-full transition-all ${
            scrolled
              ? "bg-white/90 dark:bg-[#131a26]/90 border border-zinc-200/80 dark:border-white/10 shadow-lg shadow-zinc-900/5 dark:shadow-black/40 backdrop-blur-xl"
              : "bg-white/70 dark:bg-[#131a26]/70 border border-zinc-200/60 dark:border-white/10 backdrop-blur-md"
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors cursor-pointer ${
                  isActive
                    ? "text-zinc-950 dark:text-white"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-zinc-900/[0.06] dark:bg-white/12 border border-zinc-900/[0.06] dark:border-white/10"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Utility Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs font-mono text-zinc-600 dark:text-zinc-300 bg-white/80 dark:bg-[#131a26]/80 border border-zinc-200/80 dark:border-white/10 hover:border-blue-400/60 dark:hover:border-blue-400/50 hover:text-zinc-950 dark:hover:text-white shadow-sm backdrop-blur-xl transition-all cursor-pointer"
            aria-label="Open command palette"
            title="Quick jump (⌘K)"
          >
            <Command className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>K</span>
          </button>

          <motion.button
            type="button"
            onClick={onToggleTheme}
            whileTap={{ scale: 0.92 }}
            className="p-2.5 rounded-full bg-white/85 dark:bg-[#131a26]/85 border border-zinc-200/80 dark:border-white/10 text-zinc-700 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-amber-300 shadow-sm backdrop-blur-xl transition-colors cursor-pointer"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden p-2.5 rounded-full bg-white/85 dark:bg-[#131a26]/85 border border-zinc-200/80 dark:border-white/10 text-zinc-700 dark:text-zinc-200 shadow-sm backdrop-blur-xl cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden mt-3 max-w-5xl mx-auto rounded-2xl bg-white/95 dark:bg-[#131a26]/95 border border-zinc-200/80 dark:border-white/10 shadow-xl backdrop-blur-xl p-3"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                        : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-2 mt-1 border-t border-zinc-200/70 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommand();
                  }}
                  className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5 cursor-pointer"
                >
                  <span>Quick Search</span>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/10">
                    ⌘K
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

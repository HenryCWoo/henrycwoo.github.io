import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "../data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-zinc-200/80 dark:border-white/10 py-12 mt-8">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img
            src={PROFILE.photo}
            alt="Henry Woo"
            className="w-9 h-9 rounded-full object-cover ring-1 ring-zinc-900/10 dark:ring-white/15"
          />
          <div>
            <p className="font-display font-bold text-sm text-zinc-900 dark:text-zinc-100">
              {PROFILE.name}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Built in Chicago · © {year}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-full bg-zinc-100 dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200/80 dark:hover:bg-white/12 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-full bg-zinc-100 dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/10 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Henry"
            className="p-2.5 rounded-full bg-zinc-100 dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-500/10 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs font-medium hover:bg-blue-600 dark:hover:bg-blue-400 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Film,
  Layers,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "../data/portfolio";

interface ProjectsShowcaseProps {
  skillFilter: string | null;
  onClearSkillFilter: () => void;
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & ML",
  "Web & Apps",
  "Open Source & Bots",
];

export function ProjectsShowcase({
  skillFilter,
  onClearSkillFilter,
  selectedProject,
  onSelectProject,
}: ProjectsShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showLiveGif, setShowLiveGif] = useState(true);

  useEffect(() => {
    if (skillFilter) {
      setActiveCategory("All");
      setSearchQuery(skillFilter);
    }
  }, [skillFilter]);

  // Reset GIF toggle when opening a new modal
  useEffect(() => {
    setShowLiveGif(true);
  }, [selectedProject]);

  // Close modal on Escape
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSelectProject(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject, onSelectProject]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat =
        activeCategory === "All" || project.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.shortDesc,
        project.fullDesc,
        project.category,
        ...project.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery]);

  const categoryCount = (cat: ProjectCategory) =>
    cat === "All"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === cat).length;

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
            <Code2 className="w-3.5 h-3.5" />
            Selected Works
          </span>
          <div className="mt-2 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-950 dark:text-white">
              Projects &amp; Experiments
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
              Click any project card to inspect details, tech stack, and interactive GIF demos.
            </p>
          </div>
        </motion.div>

        {/* Filter Bar + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-zinc-900/[0.05] dark:bg-white/[0.06] border border-zinc-200/70 dark:border-white/10">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-category-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-white dark:bg-[#1a2333] shadow-sm border border-zinc-200/80 dark:border-white/10"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {category}
                    <span className="text-[11px] font-mono opacity-60">
                      {categoryCount(category)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (!e.target.value && skillFilter) onClearSkillFilter();
              }}
              placeholder="Filter by tech or title..."
              aria-label="Filter projects by tech or title"
              className="w-full pl-9 pr-8 py-2 rounded-xl text-sm bg-white/90 dark:bg-[#131a26]/90 border border-zinc-200/80 dark:border-white/10 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  onClearSkillFilter();
                }}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="bento-card rounded-3xl p-12 text-center">
            <p className="font-display font-semibold text-zinc-900 dark:text-white">
              No projects match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Try clearing the search filter or browsing another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
                onClearSkillFilter();
              }}
              className="mt-4 px-4 py-2 rounded-full bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28 }}
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="group bento-card rounded-3xl overflow-hidden flex flex-col cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/8 dark:hover:shadow-black/50 hover:border-blue-400/40 dark:hover:border-blue-400/35 transition-all duration-300"
                >
                  {/* Thumbnail Preview */}
                  <div className="relative aspect-[16/10] bg-zinc-100 dark:bg-zinc-900/80 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/90 dark:bg-zinc-900/85 text-zinc-800 dark:text-zinc-200 backdrop-blur-md shadow-sm">
                        {project.category}
                      </span>
                      {project.demoGif && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-600/90 text-white backdrop-blur-md shadow-sm">
                          <Film className="w-2.5 h-2.5" />
                          GIF
                        </span>
                      )}
                    </div>

                    {/* Year pill */}
                    <span className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded-full text-[11px] font-mono bg-zinc-950/65 text-white backdrop-blur-sm shadow-sm">
                      {project.year}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-bold text-base text-zinc-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                          {project.title}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 shrink-0 text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </div>
                      <p className="mt-2 text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                        {project.shortDesc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-zinc-200/60 dark:border-white/8 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-zinc-100 dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="px-1.5 py-0.5 text-[11px] font-mono text-zinc-400">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSelectProject(null)}
            className="fixed inset-0 z-50 bg-zinc-950/60 dark:bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-[#131a26] border border-zinc-200/80 dark:border-white/12 shadow-2xl overflow-hidden my-auto"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 dark:bg-zinc-900/90 text-zinc-700 dark:text-zinc-200 hover:bg-white dark:hover:bg-zinc-800 border border-zinc-200/70 dark:border-white/15 shadow-md transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Media Stage */}
              <div className="relative aspect-[16/10] bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
                <img
                  src={
                    selectedProject.demoGif && showLiveGif
                      ? selectedProject.demoGif
                      : selectedProject.image
                  }
                  alt={selectedProject.title}
                  className="w-full h-full object-contain bg-zinc-950/5 dark:bg-black/40"
                />

                {selectedProject.demoGif && (
                  <button
                    type="button"
                    onClick={() => setShowLiveGif((v) => !v)}
                    className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-zinc-950/80 text-white backdrop-blur-md hover:bg-zinc-950 transition-colors cursor-pointer"
                  >
                    <Film className="w-3.5 h-3.5 text-blue-400" />
                    {showLiveGif ? "Playing GIF Demo · Pause" : "Show Animated GIF"}
                  </button>
                )}
              </div>

              {/* Content */}
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 font-semibold">
                    <Layers className="w-3 h-3" />
                    {selectedProject.category}
                  </span>
                  <span>•</span>
                  <span>{selectedProject.year}</span>
                  {selectedProject.featured && (
                    <>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                        <Sparkles className="w-3 h-3" />
                        Featured
                      </span>
                    </>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 font-display font-bold text-2xl text-zinc-950 dark:text-white"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {selectedProject.fullDesc}
                </p>

                {/* Tech Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-zinc-100 dark:bg-white/[0.07] text-zinc-700 dark:text-zinc-200 border border-zinc-200/70 dark:border-white/8"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Modal Actions */}
                <div className="mt-6 pt-5 border-t border-zinc-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProject(null)}
                    className="px-4 py-2 rounded-full text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/8 transition-colors cursor-pointer"
                  >
                    Close (Esc)
                  </button>

                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs sm:text-sm font-semibold hover:bg-blue-600 dark:hover:bg-blue-400 transition-colors shadow-sm"
                  >
                    {selectedProject.urlLabel}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

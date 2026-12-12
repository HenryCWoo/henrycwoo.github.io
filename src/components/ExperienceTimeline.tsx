import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Briefcase,
  ChevronDown,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";
import { AWARDS, EDUCATION, EXPERIENCES } from "../data/portfolio";
import { OrgLogo } from "./OrgLogo";

interface ExperienceTimelineProps {
  onSelectSkill: (skill: string) => void;
}

type TabMode = "work" | "education";

export function ExperienceTimeline({ onSelectSkill }: ExperienceTimelineProps) {
  const [activeTab, setActiveTab] = useState<TabMode>("work");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    google: true,
  });

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allExpanded = EXPERIENCES.every((exp) => expandedIds[exp.id]);
  const toggleAll = () => {
    const nextState = !allExpanded;
    const nextMap: Record<string, boolean> = {};
    for (const exp of EXPERIENCES) {
      nextMap[exp.id] = nextState;
    }
    setExpandedIds(nextMap);
  };

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        {/* Section Header + Segmented Control */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
              <Briefcase className="w-3.5 h-3.5" />
              Journey &amp; Credentials
            </span>
            <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-950 dark:text-white">
              Experience &amp; Education
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-zinc-900/[0.05] dark:bg-white/[0.07] border border-zinc-200/70 dark:border-white/10 self-start sm:self-auto">
            {(
              [
                { id: "work", label: "Work Experience", icon: Briefcase },
                { id: "education", label: "Education & Honors", icon: GraduationCap },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="experience-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white dark:bg-[#1a2333] shadow-sm border border-zinc-200/80 dark:border-white/10"
                    />
                  )}
                  <Icon className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === "work" ? (
            <motion.div
              key="work-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {/* Expand All Helper */}
              <div className="flex justify-end mb-4">
                <button
                  type="button"
                  onClick={toggleAll}
                  className="text-xs font-mono text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                >
                  {allExpanded ? "Collapse all roles" : "Expand all roles"}
                </button>
              </div>

              {/* Vertical Timeline */}
              <div className="relative pl-6 sm:pl-8 space-y-4 before:absolute before:left-[9px] sm:before:left-[11px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-blue-500 before:via-zinc-300 before:to-transparent dark:before:from-blue-400 dark:before:via-white/15">
                {EXPERIENCES.map((exp, idx) => {
                  const isOpen = !!expandedIds[exp.id];
                  return (
                    <motion.div
                      key={exp.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                      className="relative"
                    >
                      {/* Timeline Dot */}
                      <span
                        className={`absolute -left-6 sm:-left-8 top-6 flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 ${
                          exp.current
                            ? "bg-blue-600 border-blue-200 dark:border-blue-900 shadow-md shadow-blue-500/35"
                            : "bg-white dark:bg-[#131a26] border-zinc-300 dark:border-zinc-600"
                        }`}
                      >
                        {exp.current && (
                          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        )}
                      </span>

                      <div
                        className={`bento-card rounded-2xl sm:rounded-3xl transition-all overflow-hidden ${
                          isOpen
                            ? "ring-1 ring-blue-500/25 dark:ring-blue-400/25"
                            : "hover:border-zinc-300 dark:hover:border-white/15"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(exp.id)}
                          aria-expanded={isOpen}
                          className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer"
                        >
                          <div className="flex items-start gap-3.5 min-w-0">
                            <OrgLogo company={exp.company} />
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-display font-bold text-lg sm:text-xl text-zinc-950 dark:text-white">
                                  {exp.company}
                                </h3>
                                {exp.current && (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                                    Current
                                  </span>
                                )}
                              </div>

                              <p className="mt-0.5 text-sm sm:text-[15px] font-medium text-blue-600 dark:text-blue-400">
                                {exp.role}
                              </p>

                              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                                <span>{exp.period}</span>
                                <span>•</span>
                                <span className="inline-flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {exp.location}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0 pt-1">
                            <div className="hidden md:flex flex-wrap justify-end gap-1.5 max-w-[220px]">
                              {exp.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-zinc-100 dark:bg-white/[0.07] text-zinc-700 dark:text-zinc-300"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                            <motion.span
                              animate={{ rotate: isOpen ? 180 : 0 }}
                              transition={{ duration: 0.22 }}
                              className="p-1.5 rounded-full bg-zinc-100 dark:bg-white/8 text-zinc-500 dark:text-zinc-300"
                            >
                              <ChevronDown className="w-4 h-4" />
                            </motion.span>
                          </div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.26, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-zinc-200/70 dark:border-white/8">
                                <p className="mt-3 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                  {exp.summary}
                                </p>
                                <ul className="mt-3.5 space-y-2">
                                  {exp.highlights.map((bullet, bIdx) => (
                                    <li
                                      key={bIdx}
                                      className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-400"
                                    >
                                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-blue-400 shrink-0" />
                                      <span>{bullet}</span>
                                    </li>
                                  ))}
                                </ul>

                                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                                  {exp.stack.map((tech) => (
                                    <button
                                      key={tech}
                                      type="button"
                                      onClick={() => onSelectSkill(tech)}
                                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-blue-500/10 hover:bg-blue-500/20 text-blue-700 dark:text-blue-300 transition-colors cursor-pointer"
                                      title={`Filter projects related to ${tech}`}
                                    >
                                      {tech}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="education-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Degrees Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.id}
                    className="bento-card rounded-3xl p-6 flex flex-col"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <OrgLogo company={edu.school} size="sm" />
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-orange-500/12 text-orange-700 dark:text-orange-300">
                            <GraduationCap className="w-3.5 h-3.5" />
                            UIUC · Fighting Illini
                          </span>
                        </div>
                        <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 pt-1">
                          {edu.graduated}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg text-zinc-950 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                        {edu.school}
                      </p>

                      {edu.honors && edu.honors.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {edu.honors.map((honor) => (
                            <span
                              key={honor}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-amber-500/12 text-amber-800 dark:text-amber-300 border border-amber-500/20"
                            >
                              <Sparkles className="w-3 h-3" />
                              {honor}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 pt-4 border-t border-zinc-200/70 dark:border-white/10">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                        Selected Coursework
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="px-2.5 py-1 rounded-md text-xs bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Competitions & Awards Strip */}
              <div className="bento-card rounded-3xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-4 h-4 text-amber-500" />
                  <h3 className="font-display font-bold text-lg text-zinc-950 dark:text-white">
                    Competitions &amp; Honors
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {AWARDS.map((award) => {
                    const badgeColor =
                      award.accent === "gold"
                        ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25"
                        : award.accent === "blue"
                        ? "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/25"
                        : "bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/25";
                    return (
                      <div
                        key={award.title}
                        className="p-4 rounded-2xl bg-zinc-50/80 dark:bg-white/[0.04] border border-zinc-200/70 dark:border-white/8 flex flex-col justify-between gap-3"
                      >
                        <span
                          className={`self-start px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border ${badgeColor}`}
                        >
                          {award.placement}
                        </span>
                        <p className="font-display font-semibold text-sm text-zinc-900 dark:text-zinc-100 leading-snug">
                          {award.title}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

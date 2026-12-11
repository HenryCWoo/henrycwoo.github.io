import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { AboutBento } from "./components/AboutBento";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { ProjectsShowcase } from "./components/ProjectsShowcase";
import { CommandPalette } from "./components/CommandPalette";
import { Footer } from "./components/Footer";
import { useTheme } from "./hooks/useTheme";
import type { ProjectItem } from "./data/portfolio";

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [commandOpen, setCommandOpen] = useState(false);
  const [skillFilter, setSkillFilter] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [shuffleSignal, setShuffleSignal] = useState(0);

  // Global ⌘K / Ctrl+K listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSelectSkill = (skill: string) => {
    setSkillFilter(skill);
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen relative">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main>
        <Hero
          onOpenCommand={() => setCommandOpen(true)}
          shuffleSignal={shuffleSignal}
        />
        <AboutBento onSelectSkill={handleSelectSkill} />
        <ExperienceTimeline onSelectSkill={handleSelectSkill} />
        <ProjectsShowcase
          skillFilter={skillFilter}
          onClearSkillFilter={() => setSkillFilter(null)}
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
      </main>

      <Footer />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onShuffleFact={() => setShuffleSignal((n) => n + 1)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}

export default App;

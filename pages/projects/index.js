import React from "react";
import { motion } from "framer-motion";
import content from "../../data/content.json";
import ProjectCard from "../../components/molecules/ProjectCard";
import Topography from "../../components/Topography";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

export default function ProjectsPage() {
  return (
    <motion.main
      className="relative min-h-screen overflow-hidden px-5 pb-16 pt-6 sm:px-8 sm:pt-8 lg:px-12"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
    >
      <div className="pointer-events-none absolute inset-0 opacity-30 blur-[3px]">
        <Topography
          color="#b89138"
          lineCount={12}
          lineWidth={1.2}
          elevation={1}
          foreground={0.2}
          tilt={90}
          speed={0.12}
          direction="right"
          glow={0.3}
          depthOfField={0}
          fog={0.35}
          hoverEffect="trace"
          clickEffect="pulse"
          majorLines
          scale={0.7}
          detail={0.35}
          morph={0.2}
          brightness={1}
          markers="plus"
          glitch={0}
          opacity={1}
          mouseInteraction
          mouseRadius={1}
          mouseStrength={0.6}
          trail={0.3}
          parallax={0.5}
          intro
          lightMode={false}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="grid gap-6 border-b border-white/10 py-10 sm:py-14 md:grid-cols-[1fr_auto] md:items-end lg:py-16">
          <div>
            <p className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-[#c7a75a] sm:text-xs">
              Portafolio · Selección de obra
            </p>
            <h1 className="text-5xl font-extrabold leading-none text-white sm:text-6xl lg:text-7xl">
              Proyectos
            </h1>
          </div>
          <div className="flex items-end justify-between gap-6 md:pb-1 md:text-right">
            <p className="max-w-sm text-sm leading-relaxed text-white/65 sm:text-base">
              Espacios pensados desde su contexto, materialidad y forma de habitar.
            </p>
            <span className="shrink-0 border-l border-[#c7a75a]/50 pl-4 text-xs font-medium tabular-nums text-[#d6bd83]">
              {String(content.projects.length).padStart(2, "0")} <span className="text-white/40">/ 04</span>
            </span>
          </div>
        </header>

        <motion.section
          className="grid grid-cols-1 gap-5 pt-7 sm:pt-9 md:grid-cols-2 md:gap-6"
          aria-label="Proyectos de arquitectura"
        >
          {content.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              featured={index === 0}
            />
          ))}
        </motion.section>

        <footer className="mt-12 flex items-center justify-between border-t border-white/10 pt-5 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-white/40 sm:text-xs">
          <span>Diseño · Territorio · Construcción</span>
          <span>Armenia, Colombia</span>
        </footer>
      </div>
    </motion.main>
  );
}

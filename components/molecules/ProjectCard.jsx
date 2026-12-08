import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export const ProjectCard = ({ project, index = 0, featured = false }) => {
  console.log(project)
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3 }}
      className={`group overflow-hidden border border-white/10 bg-[#0d0e10]/90 transition-colors hover:border-[#c7a75a]/50 ${
        featured ? "md:col-span-2 md:grid md:grid-cols-[1.2fr_0.8fr]" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[linear-gradient(90deg,rgba(199,167,90,0.07)_1px,transparent_1px),linear-gradient(rgba(199,167,90,0.07)_1px,transparent_1px)] bg-[size:32px_32px] ${
          featured ? "aspect-[16/10] md:aspect-auto md:min-h-[25rem]" : "aspect-[16/10]"
        }`}
      >
        <img
          src={project.images[0]}
          alt={project.title}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
        <span className="absolute left-4 top-4 border border-white/25 bg-black/45 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/85 backdrop-blur-sm">
          Proyecto {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-col p-5 sm:p-7 md:p-8">
        <p className="mb-3 min-h-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#c7a75a]">
          {project.location || "Diseño arquitectónico"}
        </p>
        <h2 className={`mb-3 font-bold leading-tight text-white ${featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>
          {project.title}
        </h2>
        <p className="mb-7 text-sm leading-relaxed text-white/65 sm:text-[0.95rem]">
          {project.description}
        </p>
        <Link href={`/projects/${project.id}`} legacyBehavior>
          <a className="mt-auto inline-flex min-h-10 w-fit items-center gap-3 border-b border-[#c7a75a]/50 pb-1 text-xs font-bold uppercase tracking-[0.15em] text-[#e0c47d] transition-colors hover:border-[#e0c47d] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0c47d]">
            Explorar proyecto <span aria-hidden="true">↗</span>
          </a>
        </Link>
      </div>
    </motion.div>
  );
};

export default ProjectCard;

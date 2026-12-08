import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import Topography from "../../components/Topography";
import { projects } from "../../data/projects";

export default function ProjectDetail() {
  const router = useRouter();
  const { id } = router.query;
  const project = projects.find((item) => item.id === id);
  const [activeImage, setActiveImage] = useState(0);
  const images = Array.isArray(project?.images) && project.images.length
    ? project.images
    : project?.image
      ? [project.image]
      : [];

  useEffect(() => {
    setActiveImage(0);
  }, [id]);

  if (!project) {
    return (
      <motion.main
        className="relative min-h-screen overflow-hidden px-5 py-8 sm:px-8 lg:px-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="mx-auto max-w-7xl">
          <Link
            href="/projects"
            className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-[#e0c47d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0c47d]"
          >
            <span aria-hidden="true">←</span> Volver a proyectos
          </Link>
          <h1 className="mt-12 text-3xl font-bold text-white">Proyecto no encontrado</h1>
        </div>
      </motion.main>
    );
  }

  const projectNumber = String(projects.indexOf(project) + 1).padStart(2, "0");
  const currentImage = images.length ? activeImage % images.length : 0;

  const changeImage = (direction) => {
    setActiveImage((current) => (current + direction + images.length) % images.length);
  };

  return (
    <motion.main
      className="relative min-h-screen overflow-hidden px-5 pb-14 pt-6 sm:px-8 sm:pt-8 lg:px-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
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
        <header className="grid gap-5 border-b border-white/10 py-9 sm:py-12 md:grid-cols-[1fr_auto] md:items-end lg:py-14">
          <div>
            <p className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-[#c7a75a] sm:text-xs">
              Proyecto {projectNumber} · Portafolio
            </p>
            <h1 className="max-w-5xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
          </div>
          {project.location && (
            <p className="border-l border-[#c7a75a]/50 pl-4 text-sm leading-relaxed text-white/65 md:max-w-56 md:pb-1 md:text-right md:border-l-0 md:border-r md:pr-4">
              {project.location}
            </p>
          )}
        </header>

        <section
          className="pt-6 sm:pt-8"
          aria-label={`Galería de ${project.title}`}
          aria-roledescription="carrusel"
        >
          <div className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-[linear-gradient(90deg,rgba(199,167,90,0.07)_1px,transparent_1px),linear-gradient(rgba(199,167,90,0.07)_1px,transparent_1px)] bg-[size:32px_32px] sm:aspect-[16/9] lg:aspect-[2/1]">
            {images.length > 0 ? (
              <img
                key={images[currentImage]}
                src={images[currentImage]}
                alt={`${project.title}, imagen ${currentImage + 1}`}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <p className="absolute inset-0 flex items-center justify-center text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                Imagen del proyecto no disponible
              </p>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Imagen anterior"
                  title="Imagen anterior"
                  onClick={() => changeImage(-1)}
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/55 text-xl text-white backdrop-blur-sm transition-colors hover:border-[#e0c47d] hover:text-[#e0c47d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e0c47d] sm:left-5"
                >
                  <span aria-hidden="true">←</span>
                </button>
                <button
                  type="button"
                  aria-label="Imagen siguiente"
                  title="Imagen siguiente"
                  onClick={() => changeImage(1)}
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/55 text-xl text-white backdrop-blur-sm transition-colors hover:border-[#e0c47d] hover:text-[#e0c47d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e0c47d] sm:right-5"
                >
                  <span aria-hidden="true">→</span>
                </button>
              </>
            )}

            <span
              className="absolute bottom-4 right-4 bg-black/60 px-3 py-1.5 text-xs font-medium tabular-nums text-white/90 backdrop-blur-sm"
              aria-live="polite"
            >
              {String(currentImage + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
          </div>

          {images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-2" aria-label="Elegir imagen">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  aria-label={`Ver imagen ${index + 1}`}
                  aria-pressed={currentImage === index}
                  onClick={() => setActiveImage(index)}
                  className={`relative h-16 w-24 shrink-0 overflow-hidden border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e0c47d] sm:h-20 sm:w-32 ${
                    currentImage === index
                      ? "border-[#c7a75a]"
                      : "border-white/15 opacity-60 hover:border-white/50 hover:opacity-100"
                  }`}
                >
                  <img
                    src={image}
                    alt=""
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="grid gap-5 border-t border-white/10 py-8 sm:py-10 md:grid-cols-[0.7fr_1.3fr] md:gap-10">
          <div>
            <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-[#c7a75a]">
              Memoria del proyecto
            </p>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Sobre la obra</h2>
          </div>
          <p className="max-w-3xl text-sm leading-relaxed text-white/75 sm:text-base sm:leading-8">
            {project.description}
          </p>
        </section>

        <footer className="border-t border-white/10 pt-5">
          <Link
            href="/projects"
            className="inline-flex min-h-10 items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-[#e0c47d] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0c47d]"
          >
            <span aria-hidden="true">←</span> Todos los proyectos
          </Link>
        </footer>
      </div>
    </motion.main>
  );
}

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import Topography from "../../components/Topography";
import content from "../../data/content.json";

export default function ProjectDetail() {
  const router = useRouter();
  const { id } = router.query;
  const projects = content.projects;
  const project = projects.find((item) => item.id === id);
  const [activeImage, setActiveImage] = useState(0);
  const images = (
    Array.isArray(project?.images)
      ? project.images
      : project?.image
        ? [project.image]
        : []
  ).filter((image) => typeof image === "string" && image.trim().length > 0);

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

  const projectIndex = projects.indexOf(project);
  const projectAccent = /^#[\da-f]{6}$/i.test(project.colorTheme || "")
    ? project.colorTheme
    : "#c7a75a";
  const previousProject = projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const projectNumber = String(projectIndex + 1).padStart(2, "0");
  const currentImage = images.length ? activeImage % images.length : 0;
  const collageClass =
    images.length <= 1
      ? "grid-cols-1 grid-rows-1 aspect-[4/3] sm:aspect-[16/9]"
      : images.length <= 3
        ? "grid-cols-3 grid-rows-2 aspect-[3/2]"
        : "grid-cols-3 grid-rows-3 aspect-square md:grid-cols-6 md:grid-rows-2 md:aspect-[3/1]";
  const collageImages = images
    .map((image, index) => ({ image, index }))
    .sort(
      (left, right) =>
        Number(right.index === currentImage) - Number(left.index === currentImage),
    );

  const changeImage = (direction) => {
    if (images.length > 1) {
      setActiveImage((current) => (current + direction + images.length) % images.length);
    }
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
          color={projectAccent}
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
            <span
              aria-hidden="true"
              className="mb-3 block h-0.5 w-10"
              style={{ backgroundColor: projectAccent }}
            />
            <p
              className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.28em] sm:text-xs"
              style={{ color: projectAccent }}
            >
              Proyecto {projectNumber} · Portafolio
            </p>
            <h1 className="max-w-5xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
          </div>
          {project.location && (
            <p
              className="border-l pl-4 text-sm leading-relaxed text-white/65 md:max-w-56 md:pb-1 md:border-l-0 md:border-r md:pr-4 md:text-right"
              style={{ borderColor: `${projectAccent}80` }}
            >
              {project.location}
            </p>
          )}
        </header>

        <section
          className="pt-6 sm:pt-8"
          aria-label={`Galería de ${project.title}`}
          aria-roledescription="carrusel"
        >
          <div
            className={`relative grid gap-1.5 overflow-hidden border bg-[linear-gradient(90deg,rgba(199,167,90,0.07)_1px,transparent_1px),linear-gradient(rgba(199,167,90,0.07)_1px,transparent_1px)] bg-size-[32px_32px] sm:gap-2 ${collageClass}`}
            style={{ borderColor: `${projectAccent}80` }}
          >
            {collageImages.map(({ image, index }, position) => {
              const isLead = position === 0;
              const tileLayout =
                images.length === 1
                  ? "col-span-full row-span-full"
                  : isLead
                    ? images.length > 3
                      ? "col-span-2 row-span-2 md:col-span-3"
                      : "col-span-2 row-span-2"
                    : "";
              const responsiveVisibility =
                position >= 7
                  ? "hidden"
                  : position === 6
                    ? "hidden md:block"
                    : "";

              return (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  aria-label={`Ver imagen ${index + 1} de ${images.length}`}
                  aria-pressed={currentImage === index}
                  onClick={() => setActiveImage(index)}
                  className={`group/tile relative min-h-0 min-w-0 overflow-hidden bg-[#101114] text-left focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-[#e0c47d] ${tileLayout} ${responsiveVisibility}`}
                  style={
                    currentImage === index
                      ? { boxShadow: `inset 0 0 0 2px ${projectAccent}` }
                      : undefined
                  }
                >
                  <img
                    src={image}
                    alt=""
                    loading={isLead ? "eager" : "lazy"}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/tile:scale-105"
                  />
                  <span className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-black/10 opacity-70 transition-opacity group-hover/tile:opacity-100" />
                  <span className="absolute bottom-2 left-2 bg-black/55 px-2 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-sm sm:bottom-3 sm:left-3 sm:text-[0.65rem]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {position === 5 && images.length > 6 && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-lg font-semibold text-white md:hidden">
                      +{images.length - 6}
                    </span>
                  )}
                  {position === 6 && images.length > 7 && (
                    <span className="absolute inset-0 hidden items-center justify-center bg-black/55 text-lg font-semibold text-white md:flex">
                      +{images.length - 7}
                    </span>
                  )}
                </button>
              );
            })}

            {images.length === 0 && (
              <p className="absolute inset-0 flex items-center justify-center text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                Imagen del proyecto no disponible
              </p>
            )}

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Imagen anterior"
                  title="Imagen anterior"
                  onClick={() => changeImage(-1)}
                  className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/60 text-lg text-white backdrop-blur-sm transition-colors hover:border-[#e0c47d] hover:text-[#e0c47d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e0c47d] sm:left-4 sm:h-11 sm:w-11"
                  style={{ borderColor: `${projectAccent}99` }}
                >
                  <span aria-hidden="true">←</span>
                </button>
                <button
                  type="button"
                  aria-label="Imagen siguiente"
                  title="Imagen siguiente"
                  onClick={() => changeImage(1)}
                  className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/60 text-lg text-white backdrop-blur-sm transition-colors hover:border-[#e0c47d] hover:text-[#e0c47d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e0c47d] sm:right-4 sm:h-11 sm:w-11"
                  style={{ borderColor: `${projectAccent}99` }}
                >
                  <span aria-hidden="true">→</span>
                </button>
              </>
            )}

            <span
              className="absolute bottom-2 right-2 z-20 bg-black/65 px-2.5 py-1.5 text-xs font-medium tabular-nums text-white/90 backdrop-blur-sm sm:bottom-3 sm:right-3"
              aria-live="polite"
              style={{ color: projectAccent }}
            >
              {images.length
                ? String(currentImage + 1).padStart(2, "0")
                : "00"} / {String(images.length).padStart(2, "0")}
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
                      ? "border-2"
                      : "border-white/15 opacity-60 hover:border-white/50 hover:opacity-100"
                  }`}
                  style={currentImage === index ? { borderColor: projectAccent } : undefined}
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
            <p
              className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.24em]"
              style={{ color: projectAccent }}
            >
              Diseño y propósito
            </p>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Objetivo del proyecto</h2>
          </div>
          <p className="max-w-3xl text-sm leading-relaxed text-white/75 sm:text-base sm:leading-8">
            {project.description}
          </p>
        </section>

        <footer className="grid gap-5 border-t border-white/10 pt-5 sm:grid-cols-2 sm:items-end">
          <Link
            href={`/projects/${previousProject.id}`}
            className="group flex min-h-12 flex-col gap-1 text-xs font-semibold uppercase tracking-[0.13em] text-white/60 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0c47d]"
          >
            <span className="text-[0.6rem] tracking-[0.2em]" style={{ color: projectAccent }}>
              ← Proyecto anterior
            </span>
            <span className="line-clamp-1">{previousProject.title}</span>
          </Link>
          <Link
            href={`/projects/${nextProject.id}`}
            className="group flex min-h-12 flex-col gap-1 text-xs font-semibold uppercase tracking-[0.13em] text-white/60 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0c47d] sm:items-end sm:text-right"
          >
            <span className="text-[0.6rem] tracking-[0.2em]" style={{ color: projectAccent }}>
              Proyecto siguiente →
            </span>
            <span className="line-clamp-1">{nextProject.title}</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex min-h-10 items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0c47d] sm:col-span-2"
            style={{ color: projectAccent }}
          >
            <span aria-hidden="true">↗</span> Todos los proyectos
          </Link>
        </footer>
      </div>
    </motion.main>
  );
}

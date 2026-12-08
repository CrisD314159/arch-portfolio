import React from "react";
import content from "../data/content.json";
import { motion } from "framer-motion";
import Topography from "../components/Topography";
import Footer from "../components/molecules/Footer";

export default function Contact() {
  const { email, phone, address } = content.profile.contact;
  return (
    <motion.main
      className="relative min-h-[calc(100svh-4rem)] overflow-hidden px-5 pb-12 sm:px-8 lg:px-12"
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
        <header className="grid gap-6 border-b border-white/10 py-10 sm:py-14 md:grid-cols-[1fr_auto] md:items-end lg:py-16">
          <div>
            <p className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-[#c7a75a] sm:text-xs">
              Contacto · Armenia, Quindío - Colombia
            </p>
            <h1 className="max-w-4xl text-5xl font-extrabold leading-none text-white sm:text-6xl lg:text-7xl">
              Hablemos de su proyecto.
            </h1>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/65 sm:text-base md:pb-1 md:text-right">
            ¿Tiene una idea en mente? Conversemos sobre cómo llevarla del concepto al espacio construido.
          </p>
        </header>

        <section className="grid gap-10 py-9 sm:py-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16 lg:py-16">
          <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-8 md:border-b-0 md:border-r md:pb-0 md:pr-12">
            <div>
              <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-[#c7a75a]">
                Nuevas ideas, buenas conversaciones
              </p>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Estoy disponible para nuevos proyectos.
              </h2>
            </div>
            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-11 items-center gap-3 bg-[#c7a75a] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#101010] shadow-[0_8px_28px_rgba(199,167,90,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#e0c47d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0c47d]"
            >
              Escribir un correo <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="divide-y divide-white/10">
            <a
              href={`mailto:${email}`}
              className="group flex flex-col gap-2 py-5 first:pt-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0c47d] sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#c7a75a]">
                Correo electrónico
              </span>
              <span className="break-all text-base text-white/85 transition-colors group-hover:text-[#e0c47d] sm:text-lg">
                {email} <span aria-hidden="true" className="ml-1 text-sm">↗</span>
              </span>
            </a>

            <a
              href={`tel:${phone.replace(/[^\d+]/g, "")}`}
              className="group flex flex-col gap-2 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0c47d] sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#c7a75a]">
                Teléfono
              </span>
              <span className="text-base text-white/85 transition-colors group-hover:text-[#e0c47d] sm:text-lg">
                {phone} <span aria-hidden="true" className="ml-1 text-sm">↗</span>
              </span>
            </a>

            <a
              href="https://www.instagram.com/andresbarragan0427?avpt=OWJ5bHR2MG15b2xo"
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col gap-2 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0c47d] sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#c7a75a]">
                Instagram
              </span>
              <span className="text-base text-white/85 transition-colors group-hover:text-[#e0c47d] sm:text-lg">
                @andresbarragan0427 <span aria-hidden="true" className="ml-1 text-sm">↗</span>
              </span>
            </a>

            <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#c7a75a]">
                Ubicación
              </span>
              <span className="text-base text-white/70 sm:text-lg">{address}</span>
            </div>
          </div>
        </section>

        <Footer/>
      </div>
    </motion.main>
  );
}

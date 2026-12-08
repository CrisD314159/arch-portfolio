import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import content from "../data/content.json";
import Topography from "../components/Topography";

export default function Home() {
  return (
    <motion.main
      className="home-viewport relative flex h-auto min-h-[calc(100svh-4rem)] items-start justify-center overflow-visible px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-10 md:h-[calc(100svh-4rem)] md:max-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-4rem)] md:items-center md:overflow-hidden md:py-5 lg:px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Topography background */}
      <div className="pointer-events-none absolute inset-0 opacity-50 blur-[3px]">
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

      <div className="z-10 mx-auto grid w-full max-w-6xl items-center gap-3 sm:gap-5 md:grid-cols-2 md:gap-8 lg:gap-12">
        {/* Text on left */}
        <div className="order-2 min-w-0 p-2 text-center sm:p-4 md:order-1 md:p-6 md:text-left lg:p-8 ">
          <h1 className="mb-2 text-3xl font-extrabold leading-[1.05] tracking-[-0.045em] text-white sm:mb-3 sm:text-4xl lg:text-5xl [@media(max-height:700px)]:text-2xl sm:[@media(max-height:700px)]:text-3xl">
            {content.profile.name}
          </h1>
          <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-[#d6bd83] sm:mb-4 sm:text-base sm:tracking-[0.22em]">
            {content.profile.title}
          </h2>
          <p className="mb-4 whitespace-pre-line text-sm leading-relaxed text-white/80 sm:mb-5 sm:text-[clamp(0.75rem,1.15vw,0.95rem)] sm:leading-[1.55] [@media(max-height:700px)]:mb-2 [@media(max-height:700px)]:text-xs">
            {content.profile.bio}
          </p>
          <h3 className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#d6bd83] sm:mb-2 sm:text-xs sm:tracking-[0.24em]">
            Educación
          </h3>
          <ul className="mb-4 list-inside list-disc space-y-1.5 text-left text-xs leading-relaxed text-white/75 sm:mb-5 sm:space-y-1.5 [@media(max-height:700px)]:mb-2 [@media(max-height:700px)]:text-[0.65rem]">
            {content.profile.education.map((ed, i) => (
              <li key={i}>{ed}</li>
            ))}
          </ul>
          <section className="mb-5 text-left [@media(max-height:700px)]:mb-3" aria-label="Software técnico">
            <h3 className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#d6bd83]">
              Herramientas digitales
            </h3>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {content.technicalSkills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex min-w-0 items-center gap-2 border border-white/10 bg-white/[0.035] px-2 py-2"
                >
                  <img
                    src={skill.logo}
                    aria-hidden="true"
                    className={`grid size-8 shrink-0 place-items-center border border-white/10 bg-[#08090b] text-[0.68rem] font-extrabold ${skill.color}`}
                  />

                  <span className="truncate text-[0.65rem] font-medium text-white/75 sm:text-[0.7rem]">
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <div className="w-full flex gap-6 mx-auto justify-center">
            <Link
              href="/projects"
              className="inline-flex min-h-9 items-center justify-center gap-2 rounded-md bg-[#c7a75a] px-4 py-2 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-[#101010] shadow-[0_8px_28px_rgba(199,167,90,0.22)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#e0c47d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0c47d] sm:min-h-11 sm:px-5 sm:text-xs"
            >
              Ver proyectos <span aria-hidden="true">↗</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-9 items-center justify-center gap-2 rounded-md bg-[#c7a75a] px-4 py-2 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-[#101010] shadow-[0_8px_28px_rgba(199,167,90,0.22)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#e0c47d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0c47d] sm:min-h-11 sm:px-5 sm:text-xs"
            >
              Contacto <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        {/* Photo on right with blurred edges */}
        <div className="order-1 mx-auto w-full max-w-32 sm:max-w-50 md:order-2 md:max-w-none lg:max-w-[min(60vh,60rem)] [@media(max-height:700px)]:max-w-28 sm:[@media(max-height:700px)]:max-w-80 md:[@media(max-height:700px)]:max-w-[min(32vh,16rem)]">
          <Image
            src={content.profile.photo}
            alt={content.profile.name}
            width={640}
            height={640}
            priority
            sizes="(min-width: 768px) 40vw, 80vw"
            className="mx-auto aspect-square w-full rounded-full object-cover object-center mask-[radial-gradient(ellipse_at_center,black_56%,transparent_75%)]"
            style={{ filter: "drop-shadow(0_0_35px_rgba(207,181,59,0.16))" }}
          />
        </div>
      </div>
    </motion.main>
  );
}

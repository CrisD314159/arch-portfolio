import Link from "next/link";
import { useRouter } from "next/router";
import content from "../data/content.json"
import Image from "next/image";

export default function Navbar() {
  const { pathname } = useRouter();
  const projectsActive = pathname === "/projects" || pathname.startsWith("/projects/");
  const contactActive = pathname === "/contact";

  const linkClass = (active) =>
    `inline-flex min-h-11 items-center border-b-2 px-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] transition-colors sm:px-3 sm:text-xs ${
      active
        ? "border-[#c7a75a] text-[#e0c47d]"
        : "border-transparent text-white/70 hover:text-white"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08090b]/75 shadow-lg backdrop-blur-xl">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12"
      >
        <Link
          href="/"
          aria-label="Andrés Barragán, inicio"
          aria-current={pathname === "/" ? "page" : undefined}
          className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0c47d] sm:gap-3"
        >
          <Image
            aria-hidden="true"
            src={content.navbar.icon}
            alt="Navbar icon"
            width={50}
            height={50}
          />
          <span className="hidden text-[0.65rem] font-bold uppercase tracking-[0.18em] text-white sm:block">
            Andrés Barragán
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/projects"
            aria-current={pathname === "/projects" ? "page" : projectsActive ? "location" : undefined}
            className={linkClass(projectsActive)}
          >
            Proyectos
          </Link>
          <Link
            href="/contact"
            aria-current={contactActive ? "page" : undefined}
            className={linkClass(contactActive)}
          >
            Contacto
          </Link>
        </div>
      </nav>
    </header>
  );
}
import React, { useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import content from '../data/content.json';
// Topography background component from shadcn/react-bits
// Import custom placeholder Topography component (animación de fondo)
import Topography from '../components/Topography';

export default function Home() {
  const router = useRouter();

  // When user scrolls (wheel or touch), navigate to projects page with animation
  useEffect(() => {
    const handleScroll = () => {
      router.push('/projects');
    };
    window.addEventListener('wheel', handleScroll, { passive: true });
    window.addEventListener('touchstart', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('wheel', handleScroll);
      window.removeEventListener('touchstart', handleScroll);
    };
  }, [router]);

  return (
    <motion.main
      className="relative flex flex-col items-center justify-center min-h-screen px-4 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Background animation */}
      <div className="absolute inset-0 pointer-events-none">
        <Topography
          color="#6b5837"
          lineCount={34}
          lineWidth={1.2}
          elevation={0.5}
          foreground={0.2}
          tilt={32}
          speed={0.45}
          direction="right"
          glow={0.6}
          depthOfField={0.4}
          fog={0.35}
          hoverEffect="lift"
          clickEffect="pulse"
          majorLines={false}
          scale={1.8}
          detail={0.15}
          morph={0.2}
          brightness={1}
          markers="none"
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

      <div className="relative z-10 flex flex-col md:flex-row items-center max-w-5xl w-full">
        {/* Text on left */}
        <div className="md:w-1/2 text-center md:text-left md:pr-8">
          <h1 className="text-4xl font-bold text-gold mb-4">{content.profile.name}</h1>
          <h2 className="text-2xl text-gray-300 mb-4">{content.profile.title}</h2>
          <p className="text-lg text-white mb-6 whitespace-pre-line">{content.profile.bio}</p>
          <h3 className="text-xl font-semibold text-gold mb-2">Educación</h3>
          <ul className="text-gray-200 list-disc list-inside mb-8">
            {content.profile.education.map((ed, i) => (
              <li key={i}>{ed}</li>
            ))}
          </ul>
          <p className="text-gray-400">(Desplaza la página o haz scroll para ver mis proyectos)</p>
        </div>
        {/* Photo on right with blurred edges */}
        <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <Image
            src={content.profile.photo}
            alt={content.profile.name}
            width={300}
            height={300}
            className="mx-auto mb-6"
            style={{ filter: 'blur(6px)', transition: 'filter 0.3s' }}
          />
        </div>
      </div>
    </motion.main>
  );
}

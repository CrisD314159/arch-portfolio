import React, { useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import content from '../data/content.json';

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
      className="flex flex-col items-center justify-center min-h-screen px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="text-center max-w-2xl">
        <Image
          src={content.profile.photo}
          alt={content.profile.name}
          width={200}
          height={200}
          className="rounded-full mx-auto mb-6"
        />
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
    </motion.main>
  );
}

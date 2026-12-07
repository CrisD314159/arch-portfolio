import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/router';
import content from '../../data/content.json';
import ProjectCard from '../../components/molecules/ProjectCard';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

export default function ProjectsPage() {
  const router = useRouter();

  // Detect scroll up to return to home page
  useEffect(() => {
    const handleWheel = (e) => {
      if (e.deltaY < 0) {
        router.push('/');
      }
    };
    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, [router]);

  return (
    <AnimatePresence>
      <motion.main
        className="container mx-auto px-4 py-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
      >
        <h1 className="text-4xl font-bold text-gold mb-8 text-center">Proyectos</h1>
        {content.projects.map((proj) => (
          <ProjectCard key={proj.id} project={proj} />
        ))}
      </motion.main>
    </AnimatePresence>
  );
}


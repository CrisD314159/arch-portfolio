import { useRouter } from 'next/router';
import { projects } from '../../data/projects';
import { motion } from 'framer-motion';

export default function ProjectDetail() {
  const router = useRouter();
  const { id } = router.query;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <motion.main className="container mx-auto px-4 py-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <h1 className="text-3xl font-bold text-gold mb-4">Proyecto no encontrado</h1>
      </motion.main>
    );
  }

  return (
    <motion.main className="container mx-auto px-4 py-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <h1 className="text-4xl font-bold text-gold mb-6">{project.title}</h1>
      {project.location && <p className="text-gray-400 mb-4">{project.location}</p>}
      <img src={project.image} alt={project.title} className="w-full h-96 object-cover rounded mb-6" />
      <p className="text-white text-lg mb-4">{project.description}</p>
    </motion.main>
  );
}

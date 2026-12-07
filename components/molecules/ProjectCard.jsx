import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export const ProjectCard = ({ project }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-gray-900 rounded-lg overflow-hidden shadow-lg mb-8"
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-64 object-cover"
      />
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gold mb-2">{project.title}</h3>
        {project.location && (
          <p className="text-gray-400 mb-2">{project.location}</p>
        )}
        <p className="text-white mb-4">{project.description}</p>
        <Link href={`/projects/${project.id}`} legacyBehavior>
          <a className="inline-block bg-gold text-black font-semibold py-2 px-4 rounded hover:bg-yellow-500 transition">
            Ver más
          </a>
        </Link>
      </div>
    </motion.div>
  );
};

export default ProjectCard;

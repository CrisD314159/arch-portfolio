import React from 'react';
import content from '../data/content.json';
import { motion } from 'framer-motion';

export default function Contact() {
  const { email, phone, address } = content.profile.contact;
  return (
    <motion.main
      className="container mx-auto px-4 py-12 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <h1 className="text-4xl font-bold text-gold mb-6">Contacto</h1>
      <p className="text-lg text-white mb-4">Email: <a href={`mailto:${email}`} className="text-gold underline">{email}</a></p>
      <p className="text-lg text-white mb-4">Teléfono: <a href={`tel:${phone}`} className="text-gold underline">{phone}</a></p>
      <p className="text-lg text-white mb-4">Dirección: {address}</p>
    </motion.main>
  );
}

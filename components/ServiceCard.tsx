"use client";

import { motion } from "framer-motion";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, boxShadow: "0 15px 35px rgba(0,0,0,0.08)" }}
      transition={{ duration: 0.4 }}
      className="bg-nx-card border border-white/10 rounded-2xl p-6 shadow-sm"
    >
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="font-display text-lg font-semibold mb-2 text-zinc-50">{title}</h3>
      <p className="text-sm text-zinc-400">{description}</p>
    </motion.div>
  );
}
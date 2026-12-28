"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919828160900";
  const message = encodeURIComponent("I would like to know more about your services.");

  return (
    <motion.a
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="no-print fixed bottom-6 right-6 z-50 bg-green-500 text-brand-dark rounded-full p-4 shadow-lg"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={24} aria-hidden="true" />
    </motion.a>
  );
}

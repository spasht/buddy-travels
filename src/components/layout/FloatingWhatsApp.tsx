import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire with Buddy Journey Travel on WhatsApp"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.25 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      className="fixed bottom-20 right-4 z-40 flex items-center gap-2.5 rounded-full bg-[#169C48] px-4 py-3 text-sm font-bold text-white shadow-floating ring-2 ring-white transition-colors hover:bg-[#12843C] md:bottom-6 md:right-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0 fill-current" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </motion.a>
  );
};

"use client";

import { motion } from "framer-motion";

export default function SectionHead({
  label,
  title,
  index,
  inView,
}: {
  label: string;
  title: React.ReactNode;
  index: string;
  inView: boolean;
}) {
  return (
    <div className="flex items-start justify-between mb-16 lg:mb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="label mb-3">&ldquo;{label}&rdquo;</div>
        <h2 className="section-title text-paper">{title}</h2>
      </motion.div>
      <div className="index-num hidden lg:block" aria-hidden="true">
        {index}
      </div>
    </div>
  );
}

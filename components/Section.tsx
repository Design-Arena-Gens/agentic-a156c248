'use client';
import { motion } from 'framer-motion';
import React from 'react';

export function Section({
  id,
  title,
  eyebrow,
  children,
}: {
  id?: string;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-24 sm:py-32">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          {eyebrow ? (
            <div className="technical-accent text-xs text-text-secondary mb-2">{eyebrow}</div>
          ) : null}
          <h2 className="editorial-title text-3xl sm:text-4xl">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}


'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';

export type Project = {
  title: string;
  role: string;
  year: string;
  thumbnail: string;
  href?: string;
};

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.a
      href={project.href || '#'}
      target={project.href ? '_blank' : undefined}
      rel={project.href ? 'noreferrer' : undefined}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group block overflow-hidden rounded-xl border border-white/5 hover:border-white/10 transition-colors"
    >
      <div className="relative aspect-video bg-surface">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          className="object-cover opacity-90 group-hover:opacity-100 transition-opacity"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 accent-gradient opacity-30 pointer-events-none" />
      </div>
      <div className="p-4 flex items-center justify-between">
        <div>
          <div className="editorial-title text-lg">{project.title}</div>
          <div className="technical-accent text-xs text-text-secondary mt-1">
            {project.role} ? {project.year}
          </div>
        </div>
        {project.href ? (
          <div className="text-text-secondary group-hover:text-text-primary transition-colors">
            <ExternalLink className="size-4" />
          </div>
        ) : null}
      </div>
    </motion.a>
  );
}


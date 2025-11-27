import { Navbar } from '@/components/Navbar';
import { HeroScene } from '@/components/HeroScene';
import { Section } from '@/components/Section';
import { ProjectCard, type Project } from '@/components/ProjectCard';
import { motion } from 'framer-motion';

const projects: Project[] = [
  {
    title: 'Electric City ? Music Video',
    role: 'Lead Editor',
    year: '2025',
    thumbnail: 'https://images.unsplash.com/photo-1461783436728-0a921771469f?q=80&w=1600&auto=format&fit=crop',
    href: '#',
  },
  {
    title: 'Solstice Short ? Festival Cut',
    role: 'Editor / Color',
    year: '2024',
    thumbnail: 'https://images.unsplash.com/photo-1526285759904-71d1170ed2ac?q=80&w=1600&auto=format&fit=crop',
    href: '#',
  },
  {
    title: 'Kinetic Brand Montage',
    role: 'Editor',
    year: '2024',
    thumbnail: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=1600&auto=format&fit=crop',
    href: '#',
  },
  {
    title: 'Nocturne ? Experimental',
    role: 'Editor / Sound',
    year: '2023',
    thumbnail: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1600&auto=format&fit=crop',
    href: '#',
  },
  {
    title: 'Grit Campaign ? Spec',
    role: 'Editor',
    year: '2025',
    thumbnail: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=1600&auto=format&fit=crop',
    href: '#',
  },
  {
    title: 'Portrait of Motion',
    role: 'Editor',
    year: '2023',
    thumbnail: 'https://images.unsplash.com/photo-1490367605959-06955305859e?q=80&w=1600&auto=format&fit=crop',
  },
];

export default function HomePage() {
  return (
    <main id="top" className="relative">
      <div className="accent-gradient pointer-events-none absolute inset-0 -z-20 opacity-30" />
      <Navbar />
      <header className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden">
        <HeroScene />
        <div className="container-page relative">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="editorial-title text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] glow"
          >
            Editorial storytelling meets cinematic <span className="text-accent-glow">3D</span> depth.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 max-w-2xl text-text-secondary"
          >
            I am Jeshua David, a video editor focused on rhythm, structure, and the quiet
            beats between frames. I design sequences that move with intention?guided by
            typography, sound, and light.
          </motion.p>
          <div className="mt-8 flex gap-3">
            <a
              href="#work"
              className="rounded-full bg-accent-glow/20 text-accent-secondary px-5 py-3 technical-accent text-sm hover:bg-accent-glow/30 transition-colors"
            >
              View Selected Work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/10 px-5 py-3 technical-accent text-sm hover:border-white/20 transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </header>

      <Section id="work" eyebrow="Selected Works" title="Precision cut. Narrative-led.">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </Section>

      <Section id="about" eyebrow="About" title="Telling stories through editorial structure">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <p className="text-text-secondary leading-relaxed">
              With a background in documentary and music-driven editing, my work blends
              journalistic clarity with poetic pacing. I love building visual rhythm and
              crafting emotional arcs through juxtaposition, sound design, and typography.
            </p>
          </div>
          <div className="glass-surface rounded-lg p-4 technical-accent text-sm text-text-secondary">
            <div>Toolkit</div>
            <ul className="mt-2 space-y-1">
              <li>Premiere Pro, Resolve, After Effects</li>
              <li>Advanced Color Workflow</li>
              <li>Sound Design & Mix</li>
              <li>Motion Typography</li>
            </ul>
          </div>
        </div>
      </Section>

      <footer id="contact" className="py-16">
        <div className="container-page">
          <div className="glass-surface rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="editorial-title text-2xl">Let?s cut something together.</div>
              <div className="technical-accent text-sm text-text-secondary mt-1">
                Available for freelance, remote-first.
              </div>
            </div>
            <a
              href="mailto:hello@example.com"
              className="rounded-full bg-accent-glow/20 text-accent-secondary px-5 py-3 technical-accent text-sm hover:bg-accent-glow/30 transition-colors"
            >
              Email Jeshua
            </a>
          </div>
          <div className="technical-accent text-xs text-text-secondary mt-6">
            ? {new Date().getFullYear()} Jeshua David. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}


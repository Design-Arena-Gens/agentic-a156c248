'use client';
import Link from 'next/link';
import { Github, Mail, Video } from 'lucide-react';
import { motion } from 'framer-motion';

export function Navbar() {
  return (
    <div className="fixed top-0 inset-x-0 z-50">
      <div className="container-page py-4">
        <div className="glass-surface rounded-full px-5 py-3 flex items-center justify-between">
          <Link href="#top" className="group">
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex items-baseline gap-4"
            >
              <span className="editorial-title text-xl tracking-wide">JESHUA DAVID</span>
              <span className="technical-accent text-xs text-text-secondary group-hover:text-text-primary transition-colors">
                Video Editor & Visual Storyteller
              </span>
            </motion.div>
          </Link>
          <div className="flex items-center gap-3">
            <NavIcon href="mailto:hello@example.com" label="Email">
              <Mail className="size-4" />
            </NavIcon>
            <NavIcon href="https://github.com/" label="GitHub" target="_blank" rel="noreferrer">
              <Github className="size-4" />
            </NavIcon>
            <NavIcon href="#reel" label="Watch Reel">
              <Video className="size-4" />
            </NavIcon>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavIcon({
  href,
  children,
  label,
  ...rest
}: React.PropsWithChildren<{ href: string; label: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>>) {
  return (
    <a
      href={href}
      aria-label={label}
      className="glass-surface hover:bg-surface/70 rounded-full p-2 transition-colors"
      {...rest}
    >
      <span className="sr-only">{label}</span>
      <div className="text-text-secondary">{children}</div>
    </a>
  );
}


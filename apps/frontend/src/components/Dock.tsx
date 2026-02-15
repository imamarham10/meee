'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Layers, Calendar, Box, Briefcase, Github, Linkedin, Mail } from 'lucide-react';

const navItems = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: Briefcase, label: 'Work', href: '/work' },
  { icon: Calendar, label: 'Blog', href: '/articles' },
  { icon: Box, label: 'Projects', href: '/projects' },
];

const socialLinks = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/imamarham10' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/imamarham10/' },
  { icon: Mail, label: 'Email', href: 'mailto:imamarham10@gmail.com' },
];

export default function Dock() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 px-2 py-2 bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl">
        {/* Navigation Items */}
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                relative p-3 rounded-xl transition-all duration-200
                hover:bg-white/10 group
                ${isActive ? 'bg-white/10' : ''}
              `}
              title={item.label}
            >
              <Icon className="w-5 h-5 text-white/80 group-hover:text-white transition-colors" />
              {isActive && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full" />
              )}
            </Link>
          );
        })}

        {/* Separator */}
        <div className="w-px h-6 bg-white/10 mx-1" />

        {/* Social Links */}
        {socialLinks.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl transition-all duration-200 hover:bg-white/10 group"
              title={link.label}
            >
              <Icon className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
            </a>
          );
        })}
      </div>
    </div>
  );
}

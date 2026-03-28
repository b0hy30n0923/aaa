import { motion } from 'framer-motion';

const socialLinks = [
  { label: 'Instagram', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Behance', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-black px-8 md:px-16 py-12 border-t border-[#1A1A1A]">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* Logo */}
        <span className="text-white font-semibold tracking-[0.2em] uppercase text-sm">
          Makes Studio
        </span>

        {/* Social links */}
        <ul className="flex items-center gap-8">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-[#444] text-xs tracking-[0.15em] uppercase hover:text-white transition-colors duration-300"
                data-hover
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Copyright */}
        <p className="text-[#333] text-xs tracking-[0.1em]">
          © 2024 Makes Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

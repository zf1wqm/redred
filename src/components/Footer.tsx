import { motion } from 'motion/react';

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81ZM10 15.2V8.8l5.6 3.2-5.6 3.2Z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
      </svg>
    ),
  },
  {
    name: 'Weverse',
    href: 'https://weverse.io',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M4.2 6.8h2.9l1.9 7.1 2.4-7.1h2.4l2.3 7.1 1.9-7.1h2.8l-3.4 10.6h-2.5L12.6 10l-2.3 7.4H7.7L4.2 6.8Zm13.9 2.1a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="relative z-10 w-full bg-black px-6 pt-14 pb-12 text-white">
      <div className="mx-auto flex max-w-[1160px] flex-col items-center text-center">
        {/* 5 Social Icons */}
        <div className="flex items-center justify-center gap-7 sm:gap-9">
          {SOCIAL_LINKS.map((social) => (
            <motion.a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              whileHover={{ y: -3, scale: 1.12 }}
              className="text-white transition-colors duration-150 hover:text-[#E60012] focus-visible:outline-2 focus-visible:outline-[#E60012]"
            >
              {social.icon}
            </motion.a>
          ))}
        </div>

        {/* Copyright matching PC 2026 */}
        <p className="mt-7 text-[12px] tracking-wide text-white/85">
          © 2026 CORTIS. All Rights Reserved.
        </p>

        {/* Bottom Crimson Emblem */}
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          whileHover={{ rotate: -10, scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="mt-7 focus-visible:outline-2 focus-visible:outline-[#E60012]"
        >
          <img
            src="/assets/cortis/footer-emblem.png"
            alt="CORTIS Red Emblem"
            referrerPolicy="no-referrer"
            className="h-11 w-11 object-contain"
          />
        </motion.button>
      </div>
    </footer>
  );
}

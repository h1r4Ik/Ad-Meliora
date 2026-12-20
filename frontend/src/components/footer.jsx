'use client';
import React from 'react';

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/admeliora-ai' },
  { label: 'Instagram', href: 'https://www.instagram.com/admeliora.ai?igsh=MXg3OWxsYWVyeG41eQ==' },
  { label: 'X', href: 'https://x.com/admeliora_ai' },
  { label: 'YouTube', href: 'https://youtube.com/@admeliora_ai?si=3ifFUOiEppsogmlo' },
];

export default function Footer() {
  return (
    <footer id="success" className="relative z-10 font-brut text-ink border-t-2 border-ink/15">
      <div className="max-w-[1680px] mx-auto px-5 md:px-8 lg:px-10 py-8 flex flex-col md:flex-row gap-4 md:items-end md:justify-between">
        <div>
          <p className="font-display text-lg flex items-center gap-1.5">
            Ad meliora
            <span className="inline-block w-2 h-2 rounded-full bg-brut-cyan border border-ink" />
          </p>
          <p className="text-xs font-medium text-ink/70 mt-1">
            Expressive AI solutions, sticker-crafted for visionary disruptors.
          </p>
        </div>

        <div className="flex flex-col md:items-end gap-2.5">
          <div className="flex flex-wrap gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-full border-2 border-ink bg-white/85 text-[11px] font-bold text-ink no-underline shadow-[2px_2px_0_#141414] hover:bg-brut-cyan transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
          <p className="text-[11px] font-medium text-ink/60">
            © {new Date().getFullYear()} Ad Meliora. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

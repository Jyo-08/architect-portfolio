import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Globe } from 'lucide-react';
import { otherLinksData } from '../data/otherLinksData';

interface OtherLinksGridProps {
  animate?: boolean;
}

/**
 * Shared 2-column grid of statutory planning, civic governance, and land-record portal links.
 */
export const OtherLinksGrid: React.FC<OtherLinksGridProps> = ({ animate = false }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
      {otherLinksData.map((item, idx) => (
        <motion.a
          key={item.number}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={animate ? { opacity: 0, y: 15 } : false}
          animate={animate ? { opacity: 1, y: 0 } : undefined}
          transition={animate ? { duration: 0.4, delay: idx * 0.05 } : undefined}
          className="group p-6 bg-[#1E2025] border border-[#2A2D31] hover:border-[#D9383A] transition-all duration-300 flex items-start justify-between gap-4 shadow-sm hover:shadow-md"
        >
          <div className="min-w-0 space-y-2">
            <div className="flex items-center gap-2.5 text-[11px] font-mono tracking-widest uppercase">
              <span className="text-[#D9383A] font-semibold">/{item.number}</span>
              <span className="text-[#A5A7AA]">{item.category}</span>
            </div>
            <h3 className="font-serif text-base sm:text-lg font-bold text-[#F2F2F0] group-hover:text-[#D9383A] transition-colors leading-snug">
              {item.title}
            </h3>
            <div className="flex items-center gap-1.5 text-xs font-mono text-[#A5A7AA] truncate">
              <Globe className="w-3.5 h-3.5 text-[#D9383A] shrink-0" />
              <span className="truncate">{item.domain}</span>
            </div>
          </div>

          <div className="w-9 h-9 shrink-0 border border-[#2A2D31] bg-[#111214] flex items-center justify-center text-[#A5A7AA] group-hover:text-[#D9383A] group-hover:border-[#D9383A] transition-colors">
            <ExternalLink className="w-4 h-4" />
          </div>
        </motion.a>
      ))}
    </div>
  );
};

interface OtherLinksSectionProps {
  id?: string;
}

/**
 * Editorial home/summary section displaying the "Other Links" statutory & planning portal directory.
 */
export const OtherLinksSection: React.FC<OtherLinksSectionProps> = ({ id = 'other-links' }) => {
  return (
    <section id={id} className="relative py-20 sm:py-24 bg-[#111214] border-t border-[#2A2D31]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-[1.5px] bg-[#D9383A]" />
              <span className="text-xs font-mono tracking-[0.25em] text-[#D9383A] uppercase font-semibold">
                STATUTORY &amp; PLANNING PORTALS
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#F2F2F0] uppercase tracking-tight">
              Other Links
            </h2>
          </div>
          <p className="text-sm text-[#A5A7AA] max-w-md font-normal">
            Official statutory planning authorities, land-record e-services, urban affairs ministries, and public tender portals.
          </p>
        </div>

        <OtherLinksGrid />
      </div>
    </section>
  );
};

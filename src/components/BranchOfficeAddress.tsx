import React from 'react';
import { MapPin } from 'lucide-react';

const BRANCH_OFFICE_LINES = [
  'No. 132, W/1,',
  'Brahmin Street,',
  'Nenmeli Post & Village,',
  'Thirukazhukkundram Taluk,',
  'Chengalpattu District - 603003',
];

const BRANCH_OFFICE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=No.%20132%2C%20W%2F1%2C%20Brahmin%20Street%2C%20Nenmeli%20Post%20%26%20Village%2C%20Thirukazhukkundram%20Taluk%2C%20Chengalpattu%20District%20-%20603003';

/**
 * Displays the clickable Nenmeli branch office address for footer directory columns.
 */
export const BranchOfficeAddress: React.FC = () => (
  <div className="flex items-start gap-2 pt-1">
    <MapPin className="w-3.5 h-3.5 text-[#D9383A] shrink-0 mt-0.5" />
    <div>
      <strong className="text-[#D9383A] uppercase font-mono tracking-wider text-[11px] block">
        BRANCH OFFICE
      </strong>
      <a
        href={BRANCH_OFFICE_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#F2F2F0] hover:text-[#D9383A] transition-colors leading-relaxed block mt-0.5"
      >
        {BRANCH_OFFICE_LINES.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </a>
    </div>
  </div>
);


import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenAdmin?: () => void;
  isAdmin?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdmin, isAdmin }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F6F5F2]/90 backdrop-blur-md border-b border-black/8">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00]"
        >
          Musa Mdaka
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
        >
          <a
            href="#projects"
            className="hover:text-[#111111] hover:underline underline-offset-4 decoration-[#FF4D00] transition-colors whitespace-nowrap shrink-0"
          >
            Projects
          </a>
          <a
            href="#about"
            className="hover:text-[#111111] hover:underline underline-offset-4 decoration-[#FF4D00] transition-colors whitespace-nowrap shrink-0"
          >
            About
          </a>
          <a
            href="#experience"
            className="hover:text-[#111111] hover:underline underline-offset-4 decoration-[#FF4D00] transition-colors whitespace-nowrap shrink-0"
          >
            Experience
          </a>
          <a
            href="#capabilities"
            className="hover:text-[#111111] hover:underline underline-offset-4 decoration-[#FF4D00] transition-colors whitespace-nowrap shrink-0"
          >
            Capabilities
          </a>
          {isAdmin && onOpenAdmin ? (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-[#FF4D00] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Studio Admin
            </button>
          ) : (
            <a
              href="#contact"
              className="hover:text-[#111111] hover:underline underline-offset-4 decoration-[#FF4D00] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          )}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[#111111] text-white rounded-lg hover:bg-[#FF4D00] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
};

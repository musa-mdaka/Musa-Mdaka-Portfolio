import React from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { KEY_METRICS, PROFILE } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export const HeroSection: React.FC = () => {
  return (
    <section id="top" className="pt-12 lg:pt-16 pb-12">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Two-column editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left column: Typography & Primary Actions */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-between py-2">
            <div>
              <p className="font-mono text-xs text-[#52525B] tracking-normal mb-5">
                {PROFILE.kicker}
              </p>

              <h1 className="font-display text-[clamp(1.85rem,3.15vw,2.95rem)] font-semibold tracking-tight leading-[1.1] text-[#111111] text-balance mb-6">
                ICT Student &amp; Developer.{' '}
                <span className="text-[#FF4D00]">
                  Focusing on Cybersecurity, Artificial Intelligence,
                  Infrastructure, and Software solutions for real-world impact.
                </span>
              </h1>

              <p className="text-base lg:text-lg text-[#52525B] leading-relaxed max-w-2xl mb-8">
                {PROFILE.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFileName}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-[#111111] text-white rounded-lg hover:bg-[#FF4D00] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#111111] bg-[#ECEAE4] rounded-lg hover:bg-[#E2DFD7] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
              >
                <span>Explore Selected Work</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.skyframeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#FF4D00] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
              >
                <img
                  src={PROFILE.skyframeLogo}
                  alt="Skyframe Studios"
                  className="w-5 h-5 rounded-md bg-white border border-black/10 object-contain p-0.5"
                />
                <span>Skyframe Studios</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#52525B] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Compact Responsive Editorial Portrait */}
          <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[280px] sm:max-w-[310px] lg:max-w-[330px] aspect-[4/5] rounded-2xl overflow-hidden border border-black/8">
              <ResilientImage
                src={PROFILE.heroPortrait}
                alt="Musa Mdaka portrait"
                title="Musa Mdaka"
                className="w-full h-full"
                imgClassName="object-cover object-[50%_22%]"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-white">
                <p className="font-display text-base sm:text-lg font-semibold leading-snug">
                  Musa Mdaka
                </p>
                <p className="font-mono text-[11px] text-white/80 mt-0.5">
                  Head of IT · Enactus UMP · Skyframe Studios
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column key highlights strip below hero split */}
        <div className="mt-12 pt-8 border-t border-black/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <div className="flex items-center gap-3">
                {metric.logoUrl && (
                  <img
                    src={metric.logoUrl}
                    alt={metric.value}
                    className="w-8 h-8 rounded-lg bg-white border border-black/10 object-contain p-1 shrink-0"
                  />
                )}
                <div className="font-display text-3xl font-semibold tracking-tight text-[#111111] tabular-nums">
                  {metric.value}
                </div>
              </div>
              <div className="text-sm font-semibold text-[#111111]">
                {metric.label}
              </div>
              <p className="text-xs text-[#52525B] leading-relaxed">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle marquee ribbon divider */}
      <div className="mt-14 border-y border-black/8 bg-[#ECEAE4]/60 overflow-hidden py-3">
        <div className="flex whitespace-nowrap animate-marquee">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center gap-8 px-4 font-mono text-xs text-[#52525B] shrink-0"
              aria-hidden={dup === 1}
            >
              <span>Application Development</span>
              <span className="text-[#FF4D00]" aria-hidden="true">
                ·
              </span>
              <span>Artificial Intelligence</span>
              <span className="text-[#FF4D00]" aria-hidden="true">
                ·
              </span>
              <span>Cybersecurity &amp; Networking</span>
              <span className="text-[#FF4D00]" aria-hidden="true">
                ·
              </span>
              <span>Skyframe Studios</span>
              <span className="text-[#FF4D00]" aria-hidden="true">
                ·
              </span>
              <span>IGNIT3 × Red Bull South Africa</span>
              <span className="text-[#FF4D00]" aria-hidden="true">
                ·
              </span>
              <span>Enactus UMP</span>
              <span className="text-[#FF4D00]" aria-hidden="true">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

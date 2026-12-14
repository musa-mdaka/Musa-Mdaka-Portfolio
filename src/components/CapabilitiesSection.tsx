import React from 'react';
import { CAPABILITY_GROUPS } from '../data/portfolioData';

export const CapabilitiesSection: React.FC = () => {
  return (
    <section
      id="capabilities"
      data-gsap-reveal
      className="py-20 lg:py-28 border-t border-black/8"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="mb-14">
          <p className="font-mono text-xs text-[#FF4D00] mb-2.5">
            Technical Stack &amp; Competencies
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#111111] text-balance leading-[1.12]">
            Core engineering, cloud platforms &amp; academic foundation
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t border-black/10">
          {CAPABILITY_GROUPS.map((group) => (
            <div key={group.index} className="space-y-4">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs text-[#FF4D00] tabular-nums">
                  {group.index}.
                </span>
                <h3 className="font-display text-lg font-semibold text-[#111111]">
                  {group.title}
                </h3>
              </div>

              <ul className="space-y-2 text-sm text-[#52525B]">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="py-1 border-b border-black/5 last:border-b-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  EXPERIENCE_TIMELINE,
  PROFILE,
  REFERENCES,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export const AboutAndExperienceSection: React.FC = () => {
  const [showReferences, setShowReferences] = useState(false);

  return (
    <>
      {/* About & Visual Story */}
      <section
        id="about"
        data-gsap-reveal
        className="py-20 lg:py-28 border-t border-black/8"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-14">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#FF4D00] mb-2.5">
                Background &amp; Direction
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#111111] text-balance leading-[1.12]">
                Software craftsmanship grounded in real-world leadership.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base text-[#52525B] leading-relaxed max-w-[65ch]">
              <p>
                Based between Benoni and Mbombela, I am a final-year Diploma in
                ICT (Application Development) student at the University of
                Mpumalanga, specialising in Artificial Intelligence,
                Cybersecurity, and resilient IT infrastructure.
              </p>
              <p>
                Alongside my academic track, I run{' '}
                <a
                  href={PROFILE.skyframeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#111111] underline decoration-[#FF4D00] underline-offset-4 hover:text-[#FF4D00] transition-colors"
                >
                  Skyframe Studios
                </a>{' '}
                — an IT solutions and web engineering studio — and serve as{' '}
                <strong className="font-semibold text-[#111111]">
                  Head of IT at Enactus UMP
                </strong>{' '}
                while tutoring fellow ICT students and leading{' '}
                <strong className="font-semibold text-[#111111]">IGNIT3</strong>{' '}
                with Red Bull South Africa as founding partner.
              </p>
              <p className="font-mono text-xs text-[#111111] pt-1">
                Languages: {PROFILE.languages.join(' · ')}
              </p>
            </div>
          </div>

          {/* 3-photo editorial gallery using Musa's real photos */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <figure className="space-y-3">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-black/8">
                <ResilientImage
                  src={PROFILE.lifestylePortrait}
                  alt="Musa Mdaka outdoors in Benoni"
                  title="Musa Mdaka"
                  className="w-full h-full"
                  imgClassName="object-cover object-center"
                />
              </div>
              <figcaption className="font-mono text-xs text-[#52525B]">
                01 · Benoni &amp; Studio Practice
              </figcaption>
            </figure>

            <figure className="space-y-3">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-black/8">
                <ResilientImage
                  src={PROFILE.communityPhoto}
                  alt="Musa Mdaka with campus community peers"
                  title="IGNIT3 & Campus Leadership"
                  className="w-full h-full"
                  imgClassName="object-cover object-center"
                />
              </div>
              <figcaption className="flex items-center gap-2 font-mono text-xs text-[#52525B]">
                <img
                  src={PROFILE.ignit3Logo}
                  alt="IGNIT3 Logo"
                  className="w-6 h-6 rounded-md bg-white border border-black/10 object-contain p-0.5 shrink-0"
                />
                <span>02 · IGNIT3 &amp; Campus Community</span>
              </figcaption>
            </figure>

            <figure className="space-y-3">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-black/8">
                <ResilientImage
                  src={PROFILE.goldenPortrait}
                  alt="Musa Mdaka portrait in natural golden light"
                  title="Musa Mdaka"
                  className="w-full h-full"
                  imgClassName="object-cover object-top"
                />
              </div>
              <figcaption className="flex items-center gap-2 font-mono text-xs text-[#52525B]">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-14_at_13.24.53_3b27646c.jpeg"
                  alt="University of Mpumalanga Logo"
                  className="w-6 h-6 rounded-md bg-white border border-black/10 object-contain p-0.5 shrink-0"
                />
                <span>03 · University of Mpumalanga · Final-Year DICT</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Experience, Leadership & Education */}
      <section
        id="experience"
        data-gsap-reveal
        className="py-20 lg:py-28 border-t border-black/8 bg-white/70"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-xs text-[#FF4D00] mb-2.5">
                Experience &amp; Education
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#111111] leading-[1.12]">
                Roles, ventures &amp; academic progression
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowReferences((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#ECEAE4] text-[#111111] rounded-lg hover:bg-[#E2DFD7] transition-colors self-start md:self-auto whitespace-nowrap cursor-pointer"
            >
              <span>
                {showReferences ? 'Hide References' : 'View Academic & Work References'}
              </span>
              {showReferences ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="divide-y divide-black/10 border-y border-black/10">
            {EXPERIENCE_TIMELINE.map((item) => (
              <div
                key={item.id}
                className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
              >
                <div className="lg:col-span-3">
                  <div className="font-mono text-xs text-[#52525B] tabular-nums">
                    {item.period}
                  </div>
                  <div className="text-xs text-[#52525B] mt-1">
                    {item.location}
                  </div>
                </div>

                <div className="lg:col-span-4 flex items-start gap-3.5">
                  {item.logoUrl && (
                    <img
                      src={item.logoUrl}
                      alt={item.organization}
                      className="w-10 h-10 rounded-lg bg-white border border-black/10 object-contain p-1 shrink-0 mt-0.5"
                    />
                  )}
                  <div>
                    <h3
                      className={`font-display text-xl font-semibold ${
                        item.featured ? 'text-[#FF4D00]' : 'text-[#111111]'
                      }`}
                    >
                      {item.role}
                    </h3>
                    <div className="text-sm font-medium text-[#111111] mt-1">
                      {item.organization}
                    </div>
                    <div className="font-mono text-xs text-[#52525B] mt-1">
                      {item.type}
                    </div>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-[#FF4D00] hover:text-[#111111] transition-colors"
                      >
                        <span>Visit Skyframe Studios</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <ul className="lg:col-span-5 space-y-2 text-sm text-[#52525B] leading-relaxed">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {showReferences && (
            <div className="mt-10 pt-8 border-t border-black/10">
              <h3 className="font-display text-lg font-semibold text-[#111111] mb-6">
                Verified References
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {REFERENCES.map((ref) => (
                  <div
                    key={ref.name}
                    className="p-5 rounded-xl bg-[#F6F5F2] border border-black/8"
                  >
                    <div className="font-display text-base font-semibold text-[#111111]">
                      {ref.name}
                    </div>
                    <div className="text-xs font-medium text-[#FF4D00] mt-0.5 mb-2">
                      {ref.role}
                    </div>
                    <div className="font-mono text-xs text-[#52525B] break-words">
                      {ref.contact}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

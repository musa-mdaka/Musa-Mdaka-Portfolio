import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { PortfolioProject, ProjectCategory } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  projects: PortfolioProject[];
  loading?: boolean;
}

const FILTER_OPTIONS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'software', label: 'Web Platforms' },
  { id: 'prototype', label: 'Prototypes' },
  { id: 'venture', label: 'Ventures' },
];

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  prototype: 'Prototype',
  commercial: 'IT Solutions',
  software: 'Web Platform',
  venture: 'Campus Venture',
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  loading = false,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>(
    'all'
  );
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((item) => item.category === activeFilter);

  return (
    <section id="projects" data-gsap-reveal className="py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Section header + segmented filter tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs text-[#FF4D00] mb-2.5">
              Selected Case Studies
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#111111] text-balance leading-[1.12]">
              Engineered platforms, prototypes &amp; campus ventures
            </h2>
          </div>

          {/* Interactive filter controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#ECEAE4] rounded-lg self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#111111] shadow-xs'
                      : 'text-[#52525B] hover:text-[#111111]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {loading && projects.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="h-96 rounded-2xl bg-[#ECEAE4] animate-pulse"
              />
            ))}
          </div>
        ) : visibleProjects.length === 0 ? (
          <div className="rounded-2xl border border-black/10 bg-white p-12 text-center">
            <p className="font-display text-lg font-medium text-[#111111] mb-2">
              No projects match this filter yet
            </p>
            <p className="text-sm text-[#52525B] mb-4">
              Select another category to view Musa’s web platforms, prototypes, and ventures.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="px-4 py-2 text-xs font-semibold bg-[#111111] text-white rounded-lg hover:bg-[#FF4D00] transition-colors whitespace-nowrap cursor-pointer"
            >
              Show All Works
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleProjects.map((project, index) => {
              const isFeaturedCard =
                activeFilter === 'all' && project.featured && index === 0;
              return (
                <article
                  key={project.id}
                  className={`group flex flex-col justify-between rounded-2xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 ${
                    isFeaturedCard
                      ? 'md:col-span-2 lg:col-span-2 bg-[#FF4D00] text-white'
                      : 'bg-white border border-black/8 text-[#111111]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left flex flex-col h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
                  >
                    <div
                      className={`w-full overflow-hidden ${
                        isFeaturedCard ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      <ResilientImage
                        src={project.imageUrl}
                        alt={project.title}
                        title={project.title}
                        fit={project.imageFit || 'cover'}
                        className="w-full h-full"
                        imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-6 lg:p-7 flex flex-col flex-1 justify-between gap-5">
                      <div>
                        {/* Unboxed metadata row with typographic separators */}
                        <div
                          className={`flex flex-wrap items-center gap-2 font-mono text-xs mb-3 ${
                            isFeaturedCard ? 'text-white/85' : 'text-[#52525B]'
                          }`}
                        >
                          <span>{CATEGORY_LABELS[project.category]}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.status}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{project.year}</span>
                        </div>

                        <div className="flex items-center gap-3 mb-2.5">
                          {project.logoUrl && (
                            <img
                              src={project.logoUrl}
                              alt={`${project.title} mark`}
                              className="w-9 h-9 rounded-lg bg-white border border-black/10 object-contain p-1 shrink-0"
                            />
                          )}
                          <h3 className="font-display text-2xl font-semibold tracking-tight">
                            {project.title}
                          </h3>
                        </div>

                        <p
                          className={`text-sm leading-relaxed ${
                            isFeaturedCard ? 'text-white/90' : 'text-[#52525B]'
                          }`}
                        >
                          {project.summary}
                        </p>
                      </div>

                      <div
                        className={`pt-4 border-t flex items-center justify-between gap-4 ${
                          isFeaturedCard
                            ? 'border-white/20'
                            : 'border-black/8'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs truncate ${
                            isFeaturedCard ? 'text-white/85' : 'text-[#52525B]'
                          }`}
                        >
                          {project.stack.slice(0, 3).join(' · ')}
                        </span>

                        <span className="inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap shrink-0">
                          <span>Inspect</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}

        {/* Dedicated Skyframe Studios spotlight card */}
        <div className="mt-10 rounded-2xl bg-white border border-black/8 p-6 lg:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-xl bg-white border border-black/10 p-2 shrink-0 flex items-center justify-center">
              <img
                src={PROFILE.skyframeLogo}
                alt="Skyframe Studios Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="font-mono text-xs text-[#FF4D00] mb-1">
                IT Solutions Studio · Founded by Musa Mdaka
              </p>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-[#111111]">
                Skyframe Studios
              </h3>
              <p className="text-sm text-[#52525B] mt-1 max-w-xl">
                Full-stack web engineering, UI/UX systems, and IT infrastructure solutions built for ambitious organisations and growing ventures.
              </p>
            </div>
          </div>

          <a
            href={PROFILE.skyframeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#111111] text-white rounded-lg hover:bg-[#FF4D00] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Visit Skyframe Studios</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Fullscreen Case Study Modal / Lightbox */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 lg:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#F6F5F2] text-[#111111] max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-black/15"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-[#F6F5F2]/95 backdrop-blur-md px-6 lg:px-8 py-4 border-b border-black/10 flex items-center justify-between gap-4">
              <div className="font-mono text-xs text-[#52525B] truncate">
                {CATEGORY_LABELS[selectedProject.category]} ·{' '}
                {selectedProject.year}
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-[#ECEAE4] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 lg:p-8 space-y-6">
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-black/10">
                <ResilientImage
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  title={selectedProject.title}
                  fit={selectedProject.imageFit || 'cover'}
                  className="w-full h-full"
                />
              </div>

              <div>
                <div className="flex items-center gap-3.5 mb-3">
                  {selectedProject.logoUrl && (
                    <img
                      src={selectedProject.logoUrl}
                      alt={`${selectedProject.title} logo`}
                      className="w-11 h-11 rounded-xl bg-white border border-black/10 object-contain p-1.5 shrink-0"
                    />
                  )}
                  <h3
                    id="project-modal-title"
                    className="font-display text-3xl font-semibold tracking-tight"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <p className="text-base text-[#52525B] leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-5 border-y border-black/10">
                <div>
                  <div className="font-mono text-xs text-[#52525B] mb-1">
                    Role
                  </div>
                  <div className="text-sm font-semibold">
                    {selectedProject.role}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-xs text-[#52525B] mb-1">
                    Focus
                  </div>
                  <div className="text-sm font-semibold">
                    {selectedProject.focus}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-xs text-[#52525B] mb-1">
                    Status
                  </div>
                  <div className="text-sm font-semibold text-[#FF4D00]">
                    {selectedProject.status}
                  </div>
                </div>
              </div>

              <div>
                <div className="font-mono text-xs text-[#52525B] mb-2">
                  Stack &amp; Disciplines
                </div>
                <p className="text-sm font-medium text-[#111111]">
                  {selectedProject.stack.join(' · ')}
                </p>
              </div>

              {(selectedProject.liveUrl || selectedProject.repoUrl) && (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#FF4D00] text-white rounded-lg hover:bg-[#111111] transition-colors whitespace-nowrap"
                    >
                      <span>Visit Live Site</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#111111] text-white rounded-lg hover:bg-[#FF4D00] transition-colors whitespace-nowrap"
                    >
                      <span>View on GitHub</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

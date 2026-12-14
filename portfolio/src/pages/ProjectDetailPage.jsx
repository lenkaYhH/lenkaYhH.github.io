import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ALL_PROJECTS, FLAGSHIPS } from '../data/projectsIndex';
import { TopNav, SpecHeader } from '../components/SpecBlocks';

export default function ProjectDetailPage() {
  const { slug } = useParams();

  const project = ALL_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#F8F8F6] text-[#111111]">
        <TopNav activePage="projects" />
        <main className="max-w-3xl mx-auto px-6 py-24 text-center">
          <div className="font-mono-spec text-xs text-[#525252] mb-2">
            ERROR 404 // SPEC NOT FOUND
          </div>
          <h1 className="font-display-spec text-2xl font-bold mb-6">
            Project Dossier Not Found
          </h1>
          <Link
            to="/projects"
            className="font-mono-spec text-xs uppercase border border-[#111111] px-4 py-2.5 hover:bg-[#111111] hover:text-[#F8F8F6]"
          >
            ← RETURN TO ALL PROJECTS
          </Link>
        </main>
      </div>
    );
  }

  // Extract the project's dedicated Content component from its .jsx file
  const ProjectContent = project.Content;

  // Previous / Next navigation (cycles through Tier 01 Flagships if this is a Tier 01 project)
  const flagshipIndex = FLAGSHIPS.findIndex((p) => p.slug === slug);
  const prevProject =
    flagshipIndex !== -1
      ? FLAGSHIPS[(flagshipIndex - 1 + FLAGSHIPS.length) % FLAGSHIPS.length]
      : null;
  const nextProject =
    flagshipIndex !== -1
      ? FLAGSHIPS[(flagshipIndex + 1) % FLAGSHIPS.length]
      : null;

  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#111111]">
      <TopNav activePage="projects" />

      <main className="max-w-4xl mx-auto px-6 sm:px-10 py-14 sm:py-16">
        {/* Top Breadcrumb */}
        <div className="flex items-center justify-between mb-8 font-mono-spec text-xs uppercase">
          <Link to="/projects" className="text-[#525252] hover:text-[#111111]">
            ← ALL PROJECTS
          </Link>
          {/* <span className="text-[#525252]">
            {project.tier === 1 ? 'TIER 01 DOSSIER' : 'TIER 02 BUILD SPEC'}
          </span> */}
        </div>

        {/* Reusable Top Metadata Header */}
        <SpecHeader
          code={project.code}
          category={project.category}
          title={project.title}
          role={project.role}
          timeline={project.timeline}
          organization={project.organization}
          stack={project.stack}
        />

        {/* Renders everything inside `export function Content()` from that project's .jsx file */}
        <ProjectContent />

        {/* Previous / Next Dossier Footer Navigation */}
        {prevProject && nextProject && (
          <nav className="mt-16 pt-8 border-t border-[#111111] grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono-spec text-xs">
            <Link
              to={`/projects/${prevProject.slug}`}
              className="border border-[#111111] p-4 hover:bg-[#111111] hover:text-[#F8F8F6] transition-colors"
            >
              <div className="text-[10px] opacity-70 mb-1">← PREV</div>
              <div className="font-semibold uppercase">
                {prevProject.title}
              </div>
            </Link>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="border border-[#111111] p-4 text-left sm:text-right hover:bg-[#111111] hover:text-[#F8F8F6] transition-colors"
            >
              <div className="text-[10px] opacity-70 mb-1">NEXT →</div>
              <div className="font-semibold uppercase">
                {nextProject.title}
              </div>
            </Link>
          </nav>
        )}
      </main>
    </div>
  );
}
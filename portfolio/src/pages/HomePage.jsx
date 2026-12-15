import React from 'react';
import { Link } from 'react-router-dom';
import { PROFILE, EDUCATION, SKILLS } from '../data/siteConfig';
import { ALL_PROJECTS } from '../data/projectsIndex';
import { TopNav, FigureBox } from '../components/SpecBlocks';

export default function HomePage() {
  const featuredEngineering = ALL_PROJECTS.filter((p) => p.featuredOnHome).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#111111] flex flex-col">
      <TopNav activePage="home" />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 sm:px-10 py-14 sm:py-20">
        {/* ================================================================ */}
        {/* SECTION 01: SELF-INTRO HERO & PRIMARY CTAs                       */}
        {/* ================================================================ */}
        <section className="max-w-3xl">
          <div className="font-mono-spec text-xs uppercase tracking-widest text-[#525252] mb-4">
            {PROFILE.tagline} // {PROFILE.location}
          </div>

          <h1 className="font-display-spec text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] leading-[1.1] mb-6">
            {PROFILE.name}
          </h1>

          <p className="text-base sm:text-lg text-[#262626] leading-relaxed mb-8">
            {PROFILE.intro}
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 font-mono-spec text-xs uppercase tracking-wider">
            <a
              href={PROFILE.links.cv}
              target="_blank"
              rel="noreferrer"
              className="border border-[#111111] bg-[#111111] text-[#F8F8F6] px-5 py-3 hover:bg-[#0F4C81] hover:border-[#0F4C81] transition-colors"
            >
              CV
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="border border-[#111111] bg-[#F8F8F6] text-[#111111] px-5 py-3 hover:bg-[#111111] hover:text-[#F8F8F6] transition-colors"
            >
              LINKEDIN
            </a>

            <Link
              to="/projects"
              className="border border-[#111111] bg-[#F8F8F6] text-[#111111] px-5 py-3 hover:bg-[#111111] hover:text-[#F8F8F6] transition-colors"
            >
              ALL PROJECTS & ARCHIVE  
            </Link>
          </div>
        </section>

        <div className="mt-16 sm:mt-20 mb-12 border-y border-[#111111] py-3.5 px-4 bg-[#F2F2EE] flex items-center justify-between">
          <span className="font-mono-spec text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#111111]">
            ENGINEERING PORTFOLIO
          </span>
          <span className="font-mono-spec text-sm font-bold text-[#111111]" aria-hidden="true">
            ↓
          </span>
        </div>

        <section aria-label="Featured Engineering Projects">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredEngineering.map((project, index) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group border border-[#111111] bg-[#F8F8F6] flex flex-col justify-between hover:border-[#0F4C81] transition-colors"
              >
                <div>
                  {/* Card Top Metadata Strip */}
                  <div className="px-4 py-2.5 border-b border-[#111111] flex items-center justify-between font-mono-spec text-[11px] uppercase text-[#525252]">
                    <span>{project.timeline}</span>
                  </div>

                  {/* Card Visual Frame */}
                  <div className="border-b border-[#111111]">
                    <div className="aspect-16/10 w-full overflow-hidden bg-[#F2F2EE]">
                      {project.coverImg ? (
                        <img
                          src={project.coverImg}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full">
                          <FigureBox
                            schematicType={project.schematicType}
                            aspect="aspect-[16/10]"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <div className="font-mono-spec text-[11px] uppercase tracking-wider text-[#0F4C81] mb-2">
                      {project.category}
                    </div>
                    <h2 className="font-display-spec text-xl font-bold text-[#111111] group-hover:text-[#0F4C81] transition-colors mb-3">
                      {project.title}
                    </h2>
                    <p className="text-sm text-[#333333] leading-relaxed mb-5">
                      {project.shortSummary}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 pb-6 pt-2">
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-spec text-[10px] uppercase px-2 py-0.5 border border-[#D4D4D0] text-[#525252]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="pt-3 border-t border-[#D4D4D0] flex items-center justify-between font-mono-spec text-xs uppercase font-semibold text-[#111111] group-hover:text-[#0F4C81]">
                    <span>MORE DETAILS</span>
                    <span>→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Secondary prompt to explore full index */}
          <div className="mt-12 pt-8 border-t border-[#D4D4D0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#525252]">
              The full archive:
            </p>
            <Link
              to="/projects"
              className="font-mono-spec text-xs uppercase tracking-wider font-semibold text-[#111111] hover:text-[#0F4C81] underline underline-offset-4 shrink-0"
            >
              ALL PROJECTS →
            </Link>
          </div>
        </section>

        <section className="mt-16 pt-10 border-t border-[#111111]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <h2 className="font-mono-spec text-xs font-semibold uppercase tracking-widest text-[#111111] border-b border-[#D4D4D0] pb-2 mb-5">
                EDUCATION
              </h2>
              <div className="space-y-5">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree}>
                    <div className="font-mono-spec text-[11px] text-[#0F4C81] font-semibold">
                      {edu.period}
                    </div>
                    <div className="font-display-spec text-base font-bold text-[#111111]">
                      {edu.degree}
                    </div>
                    <div className="font-mono-spec text-xs text-[#525252] mb-1">
                      {edu.institution}
                    </div>
                    <p className="text-xs text-[#333333] leading-relaxed">{edu.detail}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:col-span-7">
              <h2 className="font-mono-spec text-xs font-semibold uppercase tracking-widest text-[#111111] border-b border-[#D4D4D0] pb-2 mb-5">
                TECHNICAL STACK & LANGUAGES
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {SKILLS.map((group) => (
                  <div key={group.category}>
                    <div className="font-mono-spec text-[11px] uppercase tracking-wider text-[#525252] mb-2">
                      {group.category}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono-spec text-[11px] px-2 py-0.5 border border-[#D4D4D0] bg-[#F8F8F6] text-[#111111]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#111111] py-6 px-6 sm:px-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono-spec text-xs text-[#525252]">
          <span>{PROFILE.name}</span>
          <div className="flex gap-5">
            <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="hover:text-[#111111]">
              GITHUB
            </a>
            <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#111111]">
              LINKEDIN
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
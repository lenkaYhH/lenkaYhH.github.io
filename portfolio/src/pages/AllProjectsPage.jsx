import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROFILE, HONOURS, ARCHIVE_LEDGER } from '../data/siteConfig';
import { FLAGSHIPS, SELECTED_BUILDS } from '../data/projectsIndex';
import { TopNav, FigureBox } from '../components/SpecBlocks';

const TAGS = [
  'ALL',
  '#AEROSPACE',
  '#BUILD',
  '#COMPETITION',
  '#RESEARCH',
  '#LEADERSHIP',
  '#CREATIVE',
  '#SOFTWARE'
];

export default function AllProjectsPage() {
  const [selectedTag, setSelectedTag] = useState('ALL');

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredBuilds =
    selectedTag === 'ALL'
      ? SELECTED_BUILDS
      : SELECTED_BUILDS.filter((b) => b.tag === selectedTag);

  const filteredArchive =
    selectedTag === 'ALL'
      ? ARCHIVE_LEDGER
      : ARCHIVE_LEDGER.filter((item) => item.domain === selectedTag);

  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#111111]">
      <TopNav activePage="projects" />

      {/* ================================================================== */}
      {/* WIDE-SCREEN ASYMMETRIC SHELL: STICKY SIDEBAR + ~60% MAIN SHEET      */}
      {/* ================================================================== */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-12 lg:py-16 flex flex-col lg:flex-row justify-center gap-12 xl:gap-16">
        {/* LEFT MINIMALIST STICKY SIDEBAR */}
        <aside className="w-full lg:w-56 shrink-0">
          <div className="lg:sticky lg:top-24 border border-[#111111] p-5 bg-[#F8F8F6]">
            <div className="font-mono-spec text-[11px] uppercase text-[#525252] border-b border-[#D4D4D0] pb-3 mb-4">
              <div className="text-[#0F4C81] font-semibold mt-1">{PROFILE.status}</div>
            </div>

            <div className="font-mono-spec text-[11px] uppercase tracking-wider text-[#525252] mb-2">
              INDEX NAVIGATION
            </div>
            <ul className="space-y-2 font-mono-spec text-xs border-b border-[#D4D4D0] pb-4 mb-4">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('tier-01')}
                  className="hover:text-[#0F4C81] block text-left cursor-pointer"
                >
                  01 // FEATURED
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('tier-02')}
                  className="hover:text-[#0F4C81] block text-left cursor-pointer"
                >
                  02 // SMALLER PROJECTS
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('tier-03')}
                  className="hover:text-[#0F4C81] block text-left cursor-pointer"
                >
                  03 // HONOURS & AWARDS
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('tier-04')}
                  className="hover:text-[#0F4C81] block text-left cursor-pointer"
                >
                  04 // EXPERIMENTS & ARCHIVE
                </button>
              </li>
            </ul>

            <div className="font-mono-spec text-[11px] uppercase tracking-wider text-[#525252] mb-2">
              EXTERNAL LINKS
            </div>
            <div className="flex flex-col gap-1.5 font-mono-spec text-xs">
              <a href={PROFILE.links.cv} target="_blank" rel="noreferrer" className="hover:text-[#0F4C81]">
                → CURRICULUM VITAE
              </a>
              {/* <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="hover:text-[#0F4C81]">
                → GITHUB REPOS
              </a> */}
              <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#0F4C81]">
                → LINKEDIN
              </a>
            </div>
          </div>
        </aside>

        {/* CENTER ~60% MAIN SPECIFICATION SHEET */}
        <main className="w-full lg:w-[62%] max-w-3xl">
          {/* Header */}
          <div className="border-b border-[#111111] pb-6 mb-12">
            <h1 className="font-display-spec text-3xl sm:text-4xl font-bold tracking-tight">
              All Projects & Technical Archive
            </h1>
            <p className="text-sm sm:text-base text-[#333333] mt-3 leading-relaxed">
              In the past years, I have been involved with a wide variety of activities ranging from university hardware projects, competitions, to cross-cultural initiatives. This page collects the full archive of my experiences. 
            </p>
          </div>

          {/* ============================================================== */}
          {/* TIER 01: FLAGSHIP CASE STUDIES                                 */}
          {/* ============================================================== */}
          <section id="tier-01" className="scroll-mt-24 mb-20">
            <div className="flex items-center justify-between border-b border-[#111111] pb-2 mb-8">
              <h2 className="font-mono-spec text-xs sm:text-sm font-semibold uppercase tracking-widest">
                01 // FEATURED ({FLAGSHIPS.length})
              </h2>
            </div>

            <div className="space-y-8">
              {FLAGSHIPS.map((item) => (
                <Link
                  key={item.slug}
                  to={`/projects/${item.slug}`}
                  className="group block border border-[#111111] p-6 bg-[#F8F8F6] hover:border-[#0F4C81] transition-colors"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-7">
                      <div className="flex items-center gap-3 font-mono-spec text-[11px] text-[#525252] uppercase mb-2">
                        <span className="text-[#0F4C81] font-semibold">{item.tag}</span>
                        <span>•</span>
                        <span>{item.timeline}</span>
                      </div>

                      <h3 className="font-display-spec text-xl font-bold text-[#111111] group-hover:text-[#0F4C81] transition-colors mb-1">
                        {item.title}
                      </h3>
                      <div className="font-mono-spec text-xs text-[#525252] mb-3">{item.role}</div>

                      <p className="text-sm text-[#262626] leading-relaxed mb-4">
                        {item.shortSummary}
                      </p>

                      <div className="font-mono-spec text-xs font-semibold uppercase text-[#111111] group-hover:text-[#0F4C81]">
                        MORE INFO →
                      </div>
                    </div>

                    <div className="md:col-span-5">
                      <FigureBox
                        img={item.coverImg}
                        schematicType={item.schematicType}
                        caption={item.code}
                        aspect="aspect-[4/3]"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* ============================================================== */}
          {/* TIER 02: SELECTED ENGINEERING BUILDS                           */}
          {/* ============================================================== */}
          <section id="tier-02" className="scroll-mt-24 mb-20">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111111] pb-2 mb-8">
              <h2 className="font-mono-spec text-xs sm:text-sm font-semibold uppercase tracking-widest">
                02 // SMALLER BUILDS & NON-STEM PROJECTS
              </h2>
              <span className="font-mono-spec text-[11px] text-[#525252]">
                PROTOTYPES & HACKATHONS
              </span>
            </div>

            {filteredBuilds.length === 0 ? (
              <div className="border border-[#D4D4D0] p-6 font-mono-spec text-xs text-[#525252]">
                No 02 builds match {selectedTag}. Select ALL below to reset filter.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredBuilds.map((build) => (
                  <Link
                    key={build.slug}
                    to={`/projects/${build.slug}`}
                    className="group border border-[#111111] bg-[#F8F8F6] flex flex-col justify-between hover:border-[#0F4C81] transition-colors"
                  >
                    <div>
                      <div className="border-b border-[#111111]">
                        <FigureBox
                          img={build.coverImg}
                          schematicType={build.schematicType}
                          aspect="aspect-[16/10]"
                        />
                      </div>
                      <div className="p-5">
                        <div className="flex items-center justify-between font-mono-spec text-[11px] text-[#525252] uppercase mb-2">
                          <span>
                            {build.tag}
                          </span>
                          <span>{build.timeline || build.year}</span>
                        </div>
                        <h3 className="font-display-spec text-lg font-bold text-[#111111] group-hover:text-[#0F4C81] mb-1">
                          {build.title}
                        </h3>
                        <div className="font-mono-spec text-[11px] text-[#525252] mb-3">
                          {build.organization || build.context}
                        </div>
                        <p className="text-sm text-[#333333] leading-relaxed">
                          {build.shortSummary || build.summary}
                        </p>
                      </div>
                    </div>

                    {build.stack && build.stack.length > 0 && (
                      <div className="px-5 pb-4 pt-2 flex flex-wrap gap-1.5">
                        {build.stack.map((s) => (
                          <span
                            key={s}
                            className="font-mono-spec text-[10px] px-2 py-0.5 border border-[#D4D4D0] text-[#525252]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* ============================================================== */}
          {/* TIER 03: HONOURS & EXTERNAL RECOGNITION                        */}
          {/* ============================================================== */}
          <section id="tier-03" className="scroll-mt-24 mb-20">
            <div className="border-b border-[#111111] pb-2 mb-6">
              <h2 className="font-mono-spec text-xs sm:text-sm font-semibold uppercase tracking-widest">
                03 // HONOURS, SCHOLARSHIPS, DISTINCTIONS
              </h2>
            </div>

            <div className="border border-[#111111] divide-y divide-[#111111]">
              {HONOURS.map((h) => (
                <div
                  key={h.award}
                  className="p-5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6"
                >
                  <div className="font-mono-spec text-xs font-semibold text-[#0F4C81] w-24 shrink-0">
                    {h.year}
                  </div>
                  <div>
                    <div className="font-display-spec text-base font-bold text-[#111111]">
                      {h.award}
                    </div>
                    <div className="font-mono-spec text-xs text-[#525252] mt-0.5 mb-1.5">
                      {h.issuer}
                    </div>
                    <p className="text-sm text-[#333333] leading-relaxed">{h.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ============================================================== */}
          {/* TIER 04: THE LAB & FILTERABLE ARCHIVE LEDGER                   */}
          {/* ============================================================== */}
          <section id="tier-04" className="scroll-mt-24">
            <div className="border-b border-[#111111] pb-2 mb-5">
              <h2 className="font-mono-spec text-xs sm:text-sm font-semibold uppercase tracking-widest">
                04 // COMPLETE ARCHIVE
              </h2>
            </div>

            {/* Domain Tag Filter Bar */}
            <div className="flex flex-wrap gap-2 mb-6">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`font-mono-spec text-[11px] uppercase px-2.5 py-1 border transition-colors cursor-pointer ${
                    selectedTag === tag
                      ? 'border-[#111111] bg-[#111111] text-[#F8F8F6]'
                      : 'border-[#D4D4D0] bg-[#F8F8F6] text-[#525252] hover:border-[#111111] hover:text-[#111111]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="border border-[#111111] divide-y divide-[#D4D4D0]">
              {filteredArchive.map((row) => (
                <div
                  key={row.title}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono-spec text-[11px]">
                      <span className="font-semibold text-[#111111]">{row.year}</span>
                      <span className="text-[#0F4C81]">{row.domain}</span>
                      <span className="text-[#525252]">// {row.context}</span>
                    </div>
                    <div className="font-display-spec text-base font-bold text-[#111111]">
                      {row.title}
                    </div>
                    <p className="text-sm text-[#333333] leading-relaxed">{row.outcome}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
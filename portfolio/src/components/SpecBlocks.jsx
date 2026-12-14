import React from 'react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/siteConfig';

export function TopNav({ activePage = 'home' }) {
  return (
    <header className="w-full border-b border-[#111111] bg-[#F8F8F6] sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 h-14 flex items-center justify-between">
        <Link
          to="/"
          className="font-mono-spec text-xs sm:text-sm tracking-wider uppercase font-semibold text-[#111111] hover:text-[#0F4C81] transition-colors"
        >
          {PROFILE.name} <span className="text-[#525252] hidden sm:inline"></span>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6 font-mono-spec text-xs uppercase tracking-wider">
          <Link
            to="/"
            className={`pb-0.5 transition-colors ${
              activePage === 'home'
                ? 'border-b border-[#111111] font-semibold text-[#111111]'
                : 'text-[#525252] hover:text-[#111111]'
            }`}
          >
            00 // HOME
          </Link>
          <Link
            to="/projects"
            className={`pb-0.5 transition-colors ${
              activePage === 'projects'
                ? 'border-b border-[#111111] font-semibold text-[#111111]'
                : 'text-[#525252] hover:text-[#111111]'
            }`}
          >
            01 // ALL PROJECTS
          </Link>
          <a
            href={PROFILE.links.cv}
            target="_blank"
            rel="noreferrer"
            className="border border-[#111111] px-2.5 py-1 hover:bg-[#111111] hover:text-[#F8F8F6] transition-colors"
          >
            CV.PDF ↗
          </a>
        </nav>
      </div>
    </header>
  );
}

// ============================================================================
// 2. VECTOR TECHNICAL SCHEMATICS (Fallback when imgSrc is empty)
// ============================================================================
export function SchematicPlaceholder({ type = 'cubesat' }) {
  return (
    <div className="w-full h-full bg-[#F2F2EE] flex items-center justify-center p-4 select-none">
      {type === 'cubesat' && (
        <svg viewBox="0 0 240 150" className="w-full h-full stroke-[#111111] fill-none" strokeWidth="1.2">
          <rect x="65" y="25" width="110" height="100" />
          <line x1="65" y1="75" x2="175" y2="75" strokeDasharray="3 3" />
          <rect x="82" y="38" width="76" height="24" />
          <text x="90" y="53" className="fill-[#111111] stroke-none font-mono-spec text-[8px]">
            2U // BITFLIP SRAM
          </text>
          <rect x="82" y="88" width="32" height="24" />
          <text x="87" y="103" className="fill-[#111111] stroke-none font-mono-spec text-[7px]">
            STM32
          </text>
          <rect x="126" y="88" width="32" height="24" />
          <text x="131" y="103" className="fill-[#111111] stroke-none font-mono-spec text-[7px]">
            OBC
          </text>
          <line x1="114" y1="100" x2="126" y2="100" />
          <line x1="25" y1="45" x2="65" y2="45" />
          <line x1="175" y1="45" x2="215" y2="45" />
          <circle cx="25" cy="45" r="2.5" className="fill-[#111111]" />
          <circle cx="215" cy="45" r="2.5" className="fill-[#111111]" />
        </svg>
      )}

      {type === 'spectrum' && (
        <svg viewBox="0 0 240 150" className="w-full h-full stroke-[#111111] fill-none" strokeWidth="1.2">
          <line x1="30" y1="120" x2="215" y2="120" />
          <line x1="30" y1="25" x2="30" y2="120" />
          <polyline points="30,55 55,52 70,95 85,50 115,48 130,105 145,52 175,49 190,82 210,50" />
          <polyline
            points="30,58 55,56 70,90 85,54 115,52 130,98 145,55 175,53 190,78 210,54"
            stroke="#0F4C81"
            strokeDasharray="2 2"
          />
          <text x="38" y="36" className="fill-[#111111] stroke-none font-mono-spec text-[8px]">
            JWST TRANSMISSION vs HITRAN MODEL
          </text>
          <text x="155" y="133" className="fill-[#525252] stroke-none font-mono-spec text-[7px]">
            WAVELENGTH [μm]
          </text>
        </svg>
      )}

      {type === 'robot' && (
        <svg viewBox="0 0 240 150" className="w-full h-full stroke-[#111111] fill-none" strokeWidth="1.2">
          <line x1="25" y1="30" x2="215" y2="30" />
          <line x1="25" y1="120" x2="215" y2="120" />
          <rect x="75" y="50" width="90" height="50" />
          <circle cx="90" cy="42" r="9" />
          <circle cx="150" cy="42" r="9" />
          <circle cx="90" cy="108" r="9" />
          <circle cx="150" cy="108" r="9" />
          <line x1="120" y1="75" x2="185" y2="75" stroke="#0F4C81" />
          <polyline points="179,70 185,75 179,80" stroke="#0F4C81" />
          <text x="84" y="78" className="fill-[#111111] stroke-none font-mono-spec text-[8px]">
            OMNI-CHASSIS
          </text>
        </svg>
      )}

      {type === 'i2c' && (
        <svg viewBox="0 0 240 150" className="w-full h-full stroke-[#111111] fill-none" strokeWidth="1.2">
          <rect x="28" y="45" width="68" height="60" />
          <text x="38" y="78" className="fill-[#111111] stroke-none font-mono-spec text-[8px]">
            STM32 MCU
          </text>
          <rect x="144" y="45" width="68" height="60" />
          <text x="152" y="78" className="fill-[#111111] stroke-none font-mono-spec text-[8px]">
            PAYLOAD MGR
          </text>
          <line x1="96" y1="65" x2="144" y2="65" />
          <line x1="96" y1="85" x2="144" y2="85" stroke="#0F4C81" />
          <text x="108" y="60" className="fill-[#111111] stroke-none font-mono-spec text-[7px]">
            SCL
          </text>
          <text x="108" y="96" className="fill-[#0F4C81] stroke-none font-mono-spec text-[7px]">
            SDA
          </text>
        </svg>
      )}

      {type === 'algo' && (
        <svg viewBox="0 0 240 150" className="w-full h-full stroke-[#111111] fill-none" strokeWidth="1.2">
          <circle cx="120" cy="35" r="12" />
          <circle cx="75" cy="80" r="12" />
          <circle cx="165" cy="80" r="12" />
          <circle cx="50" cy="122" r="10" />
          <circle cx="100" cy="122" r="10" />
          <circle cx="165" cy="122" r="10" />
          <line x1="111" y1="44" x2="84" y2="71" />
          <line x1="129" y1="44" x2="156" y2="71" stroke="#0F4C81" />
          <line x1="68" y1="90" x2="55" y2="113" />
          <line x1="82" y1="90" x2="95" y2="113" />
          <line x1="165" y1="92" x2="165" y2="112" stroke="#0F4C81" />
        </svg>
      )}

      {type === 'network' && (
        <svg viewBox="0 0 240 150" className="w-full h-full stroke-[#111111] fill-none" strokeWidth="1.2">
          <rect x="35" y="45" width="65" height="60" />
          <text x="48" y="78" className="fill-[#111111] stroke-none font-mono-spec text-[8px]">
            NL // RLO
          </text>
          <rect x="140" y="45" width="65" height="60" />
          <text x="150" y="78" className="fill-[#111111] stroke-none font-mono-spec text-[8px]">
            TW // DYISH
          </text>
          <line x1="100" y1="68" x2="140" y2="68" />
          <line x1="100" y1="82" x2="140" y2="82" stroke="#0F4C81" />
        </svg>
      )}
    </div>
  );
}

// ============================================================================
// 3. FRAMED ENGINEERING FIGURE BOX
// ============================================================================
export function FigureBox({
  img,
  schematicType = 'cubesat',
  caption,
  aspect = 'aspect-[4/3]',
  contain = false,
}) {
  return (
    <figure className="border border-[#111111] bg-[#F8F8F6] m-0 flex flex-col">
      <div
        className={`w-full overflow-hidden border-b border-[#111111] bg-[#F2F2EE] ${
          img && !contain ? '' : aspect
        }`}
      >
        {img ? (
          <img
            src={img}
            alt={caption || 'Engineering figure'}
            className={
              contain
                ? 'w-full h-full object-contain p-2' // Fits full image inside 4:3 frame
                : 'w-full h-auto block'               // Scales to column width, keeps natural ratio
            }
          />
        ) : (
          <SchematicPlaceholder type={schematicType} />
        )}
      </div>
      {caption && (
        <figcaption className="px-3 py-2 font-mono-spec text-[11px] text-[#525252] tracking-wide uppercase">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

// ============================================================================
// 4. REUSABLE CASE STUDY COMPONENTS (For Individual Project Pages)
// ============================================================================
export function SpecHeader({ code, category, title, role, timeline, organization, stack = [] }) {
  return (
    <header className="border-b border-[#111111] pb-8 mb-10">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono-spec text-xs text-[#525252] uppercase mb-3">
        <span>{category}</span>
        <span>{timeline}</span>
      </div>
      <h1 className="font-display-spec text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] mb-4">
        {title}
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#D4D4D0] pt-4 text-sm">
        <div>
          <span className="font-mono-spec text-[11px] uppercase text-[#525252] block">ROLE / CAPACITY</span>
          <span className="font-medium text-[#111111]">{role}</span>
        </div>
        <div>
          <span className="font-mono-spec text-[11px] uppercase text-[#525252] block">AFFILIATION / PROGRAMME</span>
          <span className="font-medium text-[#111111]">{organization}</span>
        </div>
      </div>
      {stack.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-5">
          {stack.map((item) => (
            <span
              key={item}
              className="font-mono-spec text-[11px] px-2 py-0.5 border border-[#111111] text-[#111111] uppercase"
            >
              {item}
            </span>
          ))}
        </div>
      )}
    </header>
  );
}

export function MetricsStrip({ items = [] }) {
  if (!items.length) return null;
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#111111] mb-12">
      {items.map((m, idx) => (
        <div
          key={m.label}
          className={`p-4 ${idx < items.length - 1 ? 'border-b sm:border-b-0 sm:border-r border-[#111111]' : ''}`}
        >
          <div className="font-mono-spec text-[10px] uppercase tracking-wider text-[#525252] mb-1">
            {m.label}
          </div>
          <div className="font-display-spec text-sm sm:text-base font-semibold text-[#111111]">
            {m.value}
          </div>
        </div>
      ))}
    </div>
  );
}

export function SplitBlock({
  heading,
  img,
  schematicType,
  caption,
  reverse = false,
  contain = false,
  children,
}) {
  return (
    <section className="my-12">
      {heading && (
        <h2 className="font-mono-spec text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#111111] border-b border-[#D4D4D0] pb-2 mb-6">
          {heading}
        </h2>
      )}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div
          className={`md:col-span-7 space-y-4 text-[15px] leading-relaxed text-[#222222] ${
            reverse ? 'md:order-2' : ''
          }`}
        >
          {children}
        </div>
        <div className={`md:col-span-5 ${reverse ? 'md:order-1' : ''}`}>
          <FigureBox
            img={img}
            schematicType={schematicType}
            caption={caption}
            aspect="aspect-[4/3]"
            contain={contain}
          />
        </div>
      </div>
    </section>
  );
}

export function FigureGrid({ items = [] }) {
  if (!items.length) return null;
  return (
    <section className="my-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
      {items.map((item, idx) => (
        <FigureBox
          key={idx}
          img={item.img}
          schematicType={item.schematicType || 'cubesat'}
          caption={item.caption}
          aspect="aspect-[16/10]"
        />
      ))}
    </section>
  );
}

export function CalloutBox({ title, children }) {
  return (
    <aside className="my-12 border border-[#111111] border-l-4 border-l-[#0F4C81] p-6 bg-[#F3F3EF]">
      <div className="font-mono-spec text-xs font-semibold uppercase tracking-wider text-[#0F4C81] mb-2">
        {title}
      </div>
      <div className="text-sm sm:text-[15px] leading-relaxed text-[#111111]">{children}</div>
    </aside>
  );
}

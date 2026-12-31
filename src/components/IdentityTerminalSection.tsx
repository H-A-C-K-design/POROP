import React from 'react';
import { Terminal, Shield, MapPin, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

export const IdentityTerminalSection: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>(0.05);
  const { person, coreDomains, terminalTabs } = portfolioData;

  return (
    <section
      ref={ref}
      id="page-02"
      data-page-num="2"
      className="md:min-h-[85vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="relative flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-white/10">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
              PAGE 02 // IDENTITY &amp; PROFILE
            </div>
            <div className="overflow-hidden mt-1">
              <h2
                className={`font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white ${
                  inView ? 'anim-mask-up' : 'anim-paused'
                }`}
              >
                BEYOND THE CODE.
              </h2>
            </div>
          </div>
          <span className="border border-[#dc2626]/50 bg-[#dc2626]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#f87171]">
            VERIFIED OPERATOR PROFILE
          </span>
          <span
            aria-hidden="true"
            style={{ animationDelay: '180ms' }}
            className={`absolute bottom-0 left-0 h-[1.5px] w-40 bg-gradient-to-r from-[#dc2626] to-transparent ${
              inView ? 'anim-line-x' : 'anim-paused'
            }`}
          />
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Bio & Profile Facts */}
          <div
            style={{ animationDelay: '100ms' }}
            className={`lg:col-span-6 space-y-6 ${
              inView ? 'anim-fade-up' : 'anim-paused'
            }`}
          >
            <p className="text-lg sm:text-xl leading-relaxed text-zinc-100 font-medium">
              {person.heroBio}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
              {person.extendedBio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="border border-white/12 bg-white/[0.02] p-5">
                <div className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#dc2626]">
                  <GraduationCap className="w-4 h-4" />
                  <span>ACADEMIC BASE</span>
                </div>
                <div className="mt-2 text-sm sm:text-base font-semibold text-white">
                  {person.institution}
                </div>
              </div>

              <div className="border border-white/12 bg-white/[0.02] p-5">
                <div className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#dc2626]">
                  <Shield className="w-4 h-4" />
                  <span>PRIMARY FOCUS</span>
                </div>
                <div className="mt-2 text-sm sm:text-base font-semibold text-white">
                  {person.primaryFocus}
                </div>
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626] mb-3.5">
                CORE DOMAINS &amp; FOCUS AREAS (10)
              </div>
              <div className="flex flex-wrap gap-2">
                {coreDomains.map((domain, idx) => (
                  <span
                    key={domain}
                    style={{ animationDelay: `${180 + idx * 30}ms` }}
                    className={`border border-white/15 bg-white/[0.02] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-zinc-200 ${
                      inView ? 'anim-fade-up' : 'anim-paused'
                    }`}
                  >
                    {domain}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Inline Kali Terminal Console — ALL 3 Command Outputs Shown Simultaneously */}
          <div
            style={{ animationDelay: '180ms' }}
            className={`lg:col-span-6 border border-white/15 bg-[#0c0c10] shadow-[0_20px_60px_rgba(0,0,0,0.8)] ${
              inView ? 'anim-fade-right' : 'anim-paused'
            }`}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#121218] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#dc2626]" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300">
                  <Terminal className="w-3.5 h-3.5 text-[#dc2626]" />
                  durgesh@kali-sec:~
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                SYSTEM READY
              </span>
            </div>

            <div className="divide-y divide-white/10 font-mono text-xs sm:text-[13px] leading-relaxed">
              {terminalTabs.map((block) => (
                <div key={block.cmd} className="p-5 space-y-2">
                  <div className="text-[#ef4444] font-semibold">
                    {block.prompt} {block.cmd}
                  </div>
                  <div className="space-y-1.5 pl-3 border-l border-[#dc2626]/45 break-words">
                    {block.lines.map((line) => (
                      <div key={line} className="text-zinc-200">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div className="px-5 py-3.5 flex items-center gap-2 text-[11px] text-zinc-400 bg-black/35">
                <MapPin className="w-3.5 h-3.5 text-[#dc2626]" />
                <span>Nashik, Maharashtra, India &mdash; Open to internships &amp; security collaborations</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

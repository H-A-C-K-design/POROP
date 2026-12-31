import React from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Flag,
  Rocket,
  Trophy,
} from 'lucide-react';
import { CredentialItem, portfolioData } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

const CredentialCardGrid: React.FC<{
  heading: string;
  items: CredentialItem[];
  inView: boolean;
  baseDelay?: number;
}> = ({ heading, items, inView, baseDelay = 60 }) => (
  <div>
    <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#dc2626] mb-4">
      {heading} ({items.length})
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((cred, idx) => (
        <div
          key={cred.title}
          style={{ animationDelay: `${baseDelay + idx * 45}ms` }}
          className={`border border-white/12 bg-white/[0.02] p-5 flex flex-col justify-between ${
            inView ? 'anim-fade-up' : 'anim-paused'
          }`}
        >
          <div>
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em]">
              <span className="text-[#dc2626]">{cred.type}</span>
              <span className="text-zinc-400">{cred.date}</span>
            </div>
            <h4 className="mt-2.5 text-base font-semibold text-white">
              {cred.title}
            </h4>
            <p className="mt-1 text-xs text-zinc-400">{cred.issuer}</p>
            {cred.credentialId && (
              <span className="mt-3 inline-block border border-white/10 bg-black/50 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                ID: {cred.credentialId}
              </span>
            )}
          </div>

          {(cred.verifyUrl || cred.pdfUrl) && (
            <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-2">
              {cred.verifyUrl && (
                <a
                  href={cred.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 border border-[#dc2626]/60 bg-[#dc2626]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#f87171] hover:bg-[#dc2626] hover:text-white transition-colors"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              {cred.pdfUrl && (
                <a
                  href={cred.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 border border-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-zinc-200 hover:border-white/40 transition-colors"
                >
                  <span>PDF</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
);

export const ExperienceCredentialPages: React.FC = () => {
  const page14 = useInView<HTMLElement>(0.05);
  const page15 = useInView<HTMLElement>(0.05);
  const page16 = useInView<HTMLElement>(0.05);
  const page17 = useInView<HTMLElement>(0.05);
  const page18 = useInView<HTMLElement>(0.05);

  const internshipCredentials = portfolioData.credentials.filter(
    (c) => c.type === 'Internship',
  );
  const ctfCredentials = portfolioData.credentials.filter(
    (c) => c.type === 'CTF',
  );
  const hackathonCredentials = portfolioData.credentials.filter(
    (c) => c.type === 'Hackathon' || c.type === 'Bootcamp',
  );

  return (
    <>
      {/* PAGE 14: Internships Spotlight */}
      <section
        ref={page14.ref}
        id="page-14"
        data-page-num="14"
        className="md:min-h-[85vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28 flex items-center"
      >
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                <Briefcase className="w-3.5 h-3.5" />
                <span>PAGE 14 // VERIFIED INTERNSHIPS</span>
              </div>
              <div className="overflow-hidden mt-1">
                <h2
                  className={`font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white ${
                    page14.inView ? 'anim-mask-up' : 'anim-paused'
                  }`}
                >
                  CYBER SECURITY &amp; CLOUD INTERNSHIPS
                </h2>
              </div>
            </div>
            <span className="border border-white/15 bg-white/[0.03] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-300">
              2 VERIFIED INTERNSHIPS (2026)
            </span>
            <span
              aria-hidden="true"
              style={{ animationDelay: '180ms' }}
              className={`absolute bottom-0 left-0 h-[1.5px] w-40 bg-gradient-to-r from-[#dc2626] to-transparent ${
                page14.inView ? 'anim-line-x' : 'anim-paused'
              }`}
            />
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {portfolioData.internshipsDetailed.map((intern, idx) => (
              <article
                key={intern.credentialId}
                style={{ animationDelay: `${100 + idx * 140}ms` }}
                className={`border border-white/12 bg-white/[0.02] p-7 sm:p-9 flex flex-col justify-between ${
                  page14.inView ? 'anim-fade-up' : 'anim-paused'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em]">
                    <span className="text-[#dc2626]">{intern.period}</span>
                    <span className="border border-white/15 bg-black/50 px-2.5 py-0.5 font-mono text-zinc-300">
                      ID: {intern.credentialId}
                    </span>
                  </div>
                  <h3 className="mt-3 font-[Oswald] text-2xl sm:text-3xl font-semibold uppercase text-white">
                    {intern.role}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#ef4444]">
                    {intern.organization}
                  </p>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-300">
                    {intern.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {intern.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#dc2626] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-white/10">
                  <a
                    href={intern.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[#dc2626]/65 bg-[#dc2626]/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#f87171] hover:bg-[#dc2626] hover:text-white transition-colors"
                  >
                    <span>View Verified Certificate PDF</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PAGE 15: Competitive CTF Track Record */}
      <section
        ref={page15.ref}
        id="page-15"
        data-page-num="15"
        className="md:min-h-[85vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28 flex items-center"
      >
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                <Flag className="w-3.5 h-3.5" />
                <span>PAGE 15 // CAPTURE THE FLAG RECORD</span>
              </div>
              <div className="overflow-hidden mt-1">
                <h2
                  className={`font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white ${
                    page15.inView ? 'anim-mask-up' : 'anim-paused'
                  }`}
                >
                  STATE, NATIONAL &amp; INTERNATIONAL CTFS
                </h2>
              </div>
            </div>
            <span className="border border-[#dc2626]/50 bg-[#dc2626]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#f87171]">
              TOP PERFORMING TEAM RECOGNITION
            </span>
            <span
              aria-hidden="true"
              style={{ animationDelay: '180ms' }}
              className={`absolute bottom-0 left-0 h-[1.5px] w-40 bg-gradient-to-r from-[#dc2626] to-transparent ${
                page15.inView ? 'anim-line-x' : 'anim-paused'
              }`}
            />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {ctfCredentials.map((ctf, idx) => (
              <article
                key={ctf.title}
                style={{ animationDelay: `${90 + idx * 100}ms` }}
                className={`border border-white/12 bg-white/[0.02] p-6 sm:p-7 flex flex-col justify-between ${
                  page15.inView ? 'anim-fade-up' : 'anim-paused'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.14em]">
                    <span className="text-[#dc2626]">{ctf.date}</span>
                    {ctf.credentialId && (
                      <span className="font-mono text-zinc-400">
                        ID: {ctf.credentialId}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 font-[Oswald] text-2xl sm:text-3xl font-semibold uppercase text-white">
                    {ctf.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">{ctf.issuer}</p>
                </div>

                {(ctf.verifyUrl || ctf.pdfUrl) && (
                  <div className="mt-6 flex flex-wrap gap-3 pt-4 border-t border-white/10">
                    {ctf.verifyUrl && (
                      <a
                        href={ctf.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#dc2626] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#b91c1c] transition-colors"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {ctf.pdfUrl && (
                      <a
                        href={ctf.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-white/20 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-200 hover:border-white/50 transition-colors"
                      >
                        <span>Certificate PDF</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PAGE 16: Hackathons & Innovation Bootcamps */}
      <section
        ref={page16.ref}
        id="page-16"
        data-page-num="16"
        className="md:min-h-[85vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28 flex items-center"
      >
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                <Rocket className="w-3.5 h-3.5" />
                <span>PAGE 16 // HACKATHON &amp; BOOTCAMP ARCHIVE</span>
              </div>
              <div className="overflow-hidden mt-1">
                <h2
                  className={`font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white ${
                    page16.inView ? 'anim-mask-up' : 'anim-paused'
                  }`}
                >
                  RAPID PROTOTYPING &amp; INNOVATION
                </h2>
              </div>
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
              6 VERIFIED COMPETITIONS &amp; BOOTCAMPS
            </span>
            <span
              aria-hidden="true"
              style={{ animationDelay: '180ms' }}
              className={`absolute bottom-0 left-0 h-[1.5px] w-40 bg-gradient-to-r from-[#dc2626] to-transparent ${
                page16.inView ? 'anim-line-x' : 'anim-paused'
              }`}
            />
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {hackathonCredentials.map((item, idx) => (
              <article
                key={item.title}
                style={{ animationDelay: `${80 + idx * 75}ms` }}
                className={`border border-white/12 bg-white/[0.02] p-6 flex flex-col justify-between ${
                  page16.inView ? 'anim-fade-up' : 'anim-paused'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em]">
                    <span className="text-[#dc2626]">{item.type}</span>
                    <span className="text-zinc-400">{item.date}</span>
                  </div>
                  <h3 className="mt-3 font-[Oswald] text-2xl font-semibold uppercase text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-zinc-400">{item.issuer}</p>
                  {item.credentialId && (
                    <span className="mt-3 inline-block border border-white/10 bg-black/50 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                      ID: {item.credentialId}
                    </span>
                  )}
                </div>

                {item.pdfUrl && (
                  <div className="mt-5 pt-3.5 border-t border-white/10">
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f87171] hover:text-white transition-colors"
                    >
                      <span>Certificate PDF</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PAGE 17: Full Vertical 9-Milestone Chronological Timeline */}
      <section
        ref={page17.ref}
        id="page-17"
        data-page-num="17"
        className="border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                <Trophy className="w-3.5 h-3.5" />
                <span>PAGE 17 // 04 TIMELINE &middot; VERIFIED PROGRESSION</span>
              </div>
              <div className="overflow-hidden mt-1">
                <h2
                  className={`font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white ${
                    page17.inView ? 'anim-mask-up' : 'anim-paused'
                  }`}
                >
                  EXPERIENCE &amp; JOURNEY (2025 &ndash; 2026)
                </h2>
              </div>
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
              9 CHRONOLOGICAL MILESTONES
            </span>
            <span
              aria-hidden="true"
              style={{ animationDelay: '180ms' }}
              className={`absolute bottom-0 left-0 h-[1.5px] w-40 bg-gradient-to-r from-[#dc2626] to-transparent ${
                page17.inView ? 'anim-line-x' : 'anim-paused'
              }`}
            />
          </div>

          {/* Spacious Vertical Connected Timeline with Animated Spine Draw */}
          <div className="relative mt-12 pl-6 sm:pl-10 space-y-8">
            <span
              aria-hidden="true"
              style={{ animationDelay: '120ms' }}
              className={`absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#dc2626] via-[#dc2626]/65 to-white/15 ${
                page17.inView ? 'anim-line-y' : 'anim-paused'
              }`}
            />
            {portfolioData.timeline.map((item, idx) => (
              <article
                key={item.step}
                style={{ animationDelay: `${60 + idx * 55}ms` }}
                className={`relative border border-white/12 bg-white/[0.02] p-6 sm:p-8 ${
                  page17.inView ? 'anim-fade-up' : 'anim-paused'
                }`}
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[47px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#dc2626] bg-[#09090b]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626]" />
                </span>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em]">
                      <span className="font-[Oswald] text-2xl text-[#dc2626]">
                        {item.step}
                      </span>
                      <span className="border border-white/15 bg-black/50 px-2.5 py-0.5 text-zinc-300">
                        {item.category}
                      </span>
                    </div>
                    <div className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
                      {item.period}
                    </div>
                    <h3 className="mt-2 font-[Oswald] text-2xl font-semibold uppercase text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#ef4444]">
                      {item.organization}
                    </p>
                  </div>

                  <div className="lg:col-span-8 space-y-3">
                    <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {item.highlights.map((h) => (
                        <span
                          key={h}
                          className="border border-white/12 bg-black/40 px-3 py-1 text-xs text-zinc-200"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                    {item.credentialId && (
                      <div className="pt-1 font-mono text-[11px] text-zinc-400">
                        Verified Credential ID: {item.credentialId}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PAGE 18: Complete 12-Certificate Archive — ALL Shown Inline */}
      <section
        ref={page18.ref}
        id="page-18"
        data-page-num="18"
        className="border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                <Award className="w-3.5 h-3.5" />
                <span>PAGE 18 // 05 CREDENTIALS &middot; COMPLETE INLINE ARCHIVE</span>
              </div>
              <div className="overflow-hidden mt-1">
                <h2
                  className={`font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white ${
                    page18.inView ? 'anim-mask-up' : 'anim-paused'
                  }`}
                >
                  ALL 12 VERIFIED CREDENTIALS
                </h2>
              </div>
            </div>
            <span className="border border-[#dc2626]/50 bg-[#dc2626]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#f87171]">
              ALL 12 CERTIFICATES DISPLAYED INLINE
            </span>
            <span
              aria-hidden="true"
              style={{ animationDelay: '180ms' }}
              className={`absolute bottom-0 left-0 h-[1.5px] w-40 bg-gradient-to-r from-[#dc2626] to-transparent ${
                page18.inView ? 'anim-line-x' : 'anim-paused'
              }`}
            />
          </div>

          <div className="mt-12 space-y-12">
            <CredentialCardGrid
              heading="INTERNSHIPS"
              items={internshipCredentials}
              inView={page18.inView}
              baseDelay={60}
            />
            <CredentialCardGrid
              heading="CAPTURE THE FLAG COMPETITIONS"
              items={ctfCredentials}
              inView={page18.inView}
              baseDelay={140}
            />
            <CredentialCardGrid
              heading="HACKATHONS & ENTREPRENEURSHIP BOOTCAMPS"
              items={hackathonCredentials}
              inView={page18.inView}
              baseDelay={240}
            />
          </div>
        </div>
      </section>
    </>
  );
};

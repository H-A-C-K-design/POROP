import React from 'react';
import {
  ArrowRight,
  Mail,
  Globe,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SparkleIcon } from './SparkleIcon';
import { useInView } from '../hooks/useInView';

interface FooterContactSectionProps {
  onOpenContactModal: () => void;
}

export const FooterContactSection: React.FC<FooterContactSectionProps> = ({
  onOpenContactModal,
}) => {
  const { contact, person } = portfolioData;
  const { ref, inView } = useInView<HTMLElement>(0.12);

  return (
    <footer
      ref={ref}
      id="page-20"
      data-page-num="20"
      className="relative bg-[#09090b] overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-16 sm:pt-24 pb-10">
        <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626] mb-6">
          PAGE 20 // DIRECT UPLINK &amp; CONTACT
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column: CTA Headline */}
          <div className="lg:col-span-4">
            <h2 className="font-[Oswald] text-[36px] sm:text-[42px] font-semibold uppercase leading-[0.98] tracking-[0.02em] text-white">
              <span className="block overflow-hidden">
                <span
                  style={{ animationDelay: '40ms' }}
                  className={`block ${inView ? 'anim-mask-up' : 'anim-paused'}`}
                >
                  {contact.headingLine1}
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  style={{ animationDelay: '150ms' }}
                  className={`inline-flex items-center gap-3 ${
                    inView ? 'anim-mask-up' : 'anim-paused'
                  }`}
                >
                  <span>{contact.headingLine2}</span>
                  <SparkleIcon className="w-4 h-4 text-[#dc2626]" />
                </span>
              </span>
            </h2>

            <p
              style={{ animationDelay: '240ms' }}
              className={`mt-4 max-w-[300px] text-[12.5px] leading-[1.6] text-zinc-400 ${
                inView ? 'anim-fade-up' : 'anim-paused'
              }`}
            >
              {contact.description}
            </p>

            <button
              type="button"
              onClick={onOpenContactModal}
              style={{ animationDelay: '340ms' }}
              className={`group mt-7 inline-flex items-center gap-3 cursor-pointer ${
                inView ? 'anim-fade-up' : 'anim-paused'
              }`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dc2626]/70 bg-[#1a0507] text-[#ef4444] transition-all duration-300 group-hover:bg-[#dc2626] group-hover:text-white">
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#dc2626] group-hover:text-[#f87171] transition-colors">
                {contact.statusBadge}
              </span>
            </button>
          </div>

          {/* Middle Column: Contact Channels */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href={`mailto:${contact.email}`}
              style={{ animationDelay: '140ms' }}
              className={`group flex items-center gap-4 text-[13px] text-zinc-200 hover:text-white transition-colors ${
                inView ? 'anim-fade-up' : 'anim-paused'
              }`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dc2626]/65 bg-[#1a0507]/80 text-[#ef4444] transition-colors group-hover:border-[#dc2626] group-hover:bg-[#dc2626]/20">
                <Mail className="w-4 h-4" />
              </span>
              <span className="truncate">{contact.email}</span>
            </a>

            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noreferrer"
              style={{ animationDelay: '220ms' }}
              className={`group flex items-center gap-4 text-[13px] text-zinc-200 hover:text-white transition-colors ${
                inView ? 'anim-fade-up' : 'anim-paused'
              }`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dc2626]/65 bg-[#1a0507]/80 text-[#ef4444] transition-colors group-hover:border-[#dc2626] group-hover:bg-[#dc2626]/20">
                <Globe className="w-4 h-4" />
              </span>
              <span className="truncate">{contact.githubLabel}</span>
            </a>

            <div
              style={{ animationDelay: '300ms' }}
              className={`flex items-center gap-4 text-[13px] text-zinc-200 ${
                inView ? 'anim-fade-up' : 'anim-paused'
              }`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dc2626]/65 bg-[#1a0507]/80 text-[#ef4444]">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <span className="truncate">{contact.institutionLabel}</span>
            </div>

            <div
              style={{ animationDelay: '380ms' }}
              className={`flex items-center gap-4 text-[13px] text-zinc-200 ${
                inView ? 'anim-fade-up' : 'anim-paused'
              }`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dc2626]/65 bg-[#1a0507]/80 text-[#ef4444]">
                <MapPin className="w-4 h-4" />
              </span>
              <span className="truncate">{contact.locationLabel}</span>
            </div>
          </div>

          {/* Right Column: Moody Laptop & Mug Studio Image */}
          <div className="lg:col-span-4 relative flex justify-center lg:justify-end">
            <div
              style={{ animationDelay: '260ms' }}
              className={`cinema-sheen-layer relative w-full max-w-[440px] aspect-[16/10] overflow-hidden ${
                inView ? 'anim-clip-curtain cinema-sheen-active' : 'anim-paused'
              }`}
            >
              <img
                src={person.footerMockupSrc}
                alt="Dark obsidian workstation showing We Secure Digital Systems and D monogram mug"
                className="h-full w-full object-cover object-center"
              />
              {/* Seamless vignette edge melting into #09090b */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 60% 52%, transparent 45%, #09090b 96%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#09090b] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#09090b] to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Minimal Copyright Bottom Strip */}
        <div
          style={{ animationDelay: '440ms' }}
          className={`mt-10 pt-5 pb-[max(0.5rem,env(safe-area-inset-bottom))] border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10.5px] uppercase tracking-[0.14em] text-zinc-500 text-center sm:text-left ${
            inView ? 'anim-fade-up' : 'anim-paused'
          }`}
        >
          <div>
            &copy; 2026 {person.fullName} &mdash; CyberSecurity &amp; Ethical Hacker
          </div>
          <div className="flex items-center gap-5">
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-200 transition-colors"
            >
              GitHub
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="hover:text-zinc-200 transition-colors"
            >
              Email
            </a>
            <a href="#top" className="hover:text-[#dc2626] transition-colors">
              Back to Top &uarr;
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

import React, { useState } from 'react';
import { CheckCircle2, Mail, Send, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

export const EngagementPage: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>(0.12);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const subjectText =
      form.subject || `Security Collaboration Inquiry from ${form.name}`;
    const bodyText = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const mailtoUrl = `mailto:${portfolioData.contact.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

    try {
      await navigator.clipboard.writeText(
        `To: ${portfolioData.contact.email}\nSubject: ${subjectText}\n\n${bodyText}`,
      );
    } catch {
      // Clipboard fallback ignored if restricted
    }

    window.open(mailtoUrl, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <section
      ref={ref}
      id="page-19"
      data-page-num="19"
      className="md:min-h-[85vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="relative flex flex-wrap items-center justify-between gap-3 pb-7 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>PAGE 19 // COLLABORATION MATRIX &amp; INQUIRY</span>
            </div>
            <div className="overflow-hidden mt-1">
              <h2
                className={`font-[Oswald] text-3xl sm:text-4xl font-semibold uppercase tracking-[0.04em] text-white ${
                  inView ? 'anim-mask-up' : 'anim-paused'
                }`}
              >
                ESTABLISH DIRECT UPLINK
              </h2>
            </div>
          </div>
          <span className="border border-white/15 bg-white/[0.03] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-300">
            OPEN TO COLLABORATIONS
          </span>
          <span
            aria-hidden="true"
            style={{ animationDelay: '180ms' }}
            className={`absolute bottom-0 left-0 h-[1.5px] w-40 bg-gradient-to-r from-[#dc2626] to-transparent ${
              inView ? 'anim-line-x' : 'anim-paused'
            }`}
          />
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left 4 Scope Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {portfolioData.collaborationScopes.map((scope, idx) => (
              <div
                key={scope.code}
                style={{ animationDelay: `${90 + idx * 90}ms` }}
                className={`border border-white/12 bg-white/[0.02] p-5 flex flex-col justify-between ${
                  inView ? 'anim-fade-up' : 'anim-paused'
                }`}
              >
                <div>
                  <span className="font-[Oswald] text-xl font-semibold text-[#dc2626]">
                    {scope.code}
                  </span>
                  <h3 className="mt-2 font-[Oswald] text-lg font-semibold uppercase text-white">
                    {scope.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {scope.description}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {scope.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/12 bg-black/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Direct Inquiry Form */}
          <div
            style={{ animationDelay: '200ms' }}
            className={`lg:col-span-6 border border-white/15 bg-[#0e0e12] p-6 sm:p-8 ${
              inView ? 'anim-fade-right' : 'anim-paused'
            }`}
          >
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
              <Mail className="w-4 h-4" />
              <span>TRANSMIT INQUIRY // {portfolioData.contact.email}</span>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Mercer"
                    className="w-full border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#dc2626] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-300 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#dc2626] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-300 mb-1.5">
                  Subject *
                </label>
                <input
                  required
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="Cybersecurity Internship / CTF Collaboration"
                  className="w-full border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#dc2626] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-300 mb-1.5">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Share details regarding security assessment, role, or engineering project..."
                  className="w-full border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#dc2626] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 bg-[#dc2626] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#b91c1c] transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Compose via Email</span>
                </button>
                {sent && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Inquiry copied &amp; mail dialog launched.</span>
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

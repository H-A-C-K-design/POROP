import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  ExternalLink,
  Github,
  Shield,
  Award,
  CheckCircle2,
  Mail,
  Send,
  FolderGit2,
} from 'lucide-react';
import { ProjectItem, portfolioData } from '../data/portfolioData';
import { MOTION_EASINGS } from '../motion/revealConfig';

type ModalType =
  | { kind: 'project'; project: ProjectItem }
  | { kind: 'all-projects' }
  | { kind: 'credentials' }
  | { kind: 'arsenal' }
  | { kind: 'contact' }
  | null;

interface PortfolioModalsProps {
  modal: ModalType;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const PortfolioModals: React.FC<PortfolioModalsProps> = ({
  modal,
  onClose,
  onSelectProject,
}) => {
  const [credFilter, setCredFilter] = useState<string>('All');
  const [contactSent, setContactSent] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (modal) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [modal, onClose]);

  const handleMailtoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const subjectText =
      contactForm.subject ||
      `Security Collaboration Inquiry from ${contactForm.name}`;
    const bodyText = `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`;
    const mailtoUrl = `mailto:${portfolioData.contact.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

    try {
      await navigator.clipboard.writeText(
        `To: ${portfolioData.contact.email}\nSubject: ${subjectText}\n\n${bodyText}`,
      );
    } catch {
      // Clipboard access may be restricted in some contexts
    }

    window.open(mailtoUrl, '_blank', 'noopener,noreferrer');
    setContactSent(true);
  };

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          key="portfolio-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            key="portfolio-modal-dialog"
            initial={{ opacity: 0, scale: 0.94, y: 20, rotateX: 8 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              rotateX: 0,
              transition: { duration: 0.42, ease: MOTION_EASINGS.expoOut },
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
              y: 12,
              transition: { duration: 0.22 },
            }}
            style={{ transformPerspective: 1100 }}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto border border-white/15 bg-[#0e0e12] text-zinc-100 shadow-[0_25px_90px_rgba(0,0,0,0.9)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <motion.button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              whileHover={{ scale: 1.08, rotate: 90 }}
              whileTap={{ scale: 0.92 }}
              className="sticky top-4 float-right mr-4 mt-4 z-20 flex h-9 w-9 items-center justify-center border border-white/15 bg-[#16161b] text-zinc-300 hover:border-[#dc2626] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </motion.button>

            {/* Project Dossier Modal */}
            {modal.kind === 'project' && (
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
                  <span className="text-[#dc2626]">
                    PROJECT {modal.project.index} // {modal.project.period}
                  </span>
                  <span className="border border-white/15 bg-white/[0.03] px-2.5 py-0.5 text-zinc-300">
                    {modal.project.status}
                  </span>
                </div>

                <h3 className="mt-3 font-[Oswald] text-3xl sm:text-4xl font-semibold uppercase tracking-[0.03em] text-white">
                  {modal.project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#ef4444]">
                  {modal.project.subtitle}
                </p>

                {modal.project.image && (
                  <div className="mt-5 aspect-[16/9] w-full overflow-hidden border border-white/12 bg-black">
                    <img
                      src={modal.project.image}
                      alt={modal.project.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                  {modal.project.description}
                </p>

                <div className="mt-6">
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                    VERIFIED ARCHITECTURE &amp; BUILD NOTES
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {modal.project.architectureNotes.map((note) => (
                      <li
                        key={note}
                        className="flex items-start gap-2.5 text-[13px] text-zinc-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#dc2626] shrink-0 mt-0.5" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                    TECHNOLOGY STACK
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {modal.project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/15 bg-white/[0.03] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap gap-3">
                  {modal.project.liveUrl && (
                    <a
                      href={modal.project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-[#dc2626] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#b91c1c] transition-colors"
                    >
                      <span>Live Deployment</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {modal.project.githubUrl && (
                    <a
                      href={modal.project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.03] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:border-[#dc2626] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>View Repository</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* All Projects & Public Repositories Modal */}
            {modal.kind === 'all-projects' && (
              <div className="p-6 sm:p-8">
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                  COMPLETE ARCHIVE // 31+ REPOSITORIES
                </div>
                <h3 className="mt-2 font-[Oswald] text-3xl font-semibold uppercase tracking-[0.03em] text-white">
                  ALL FEATURED SYSTEMS &amp; SECURITY REPOS
                </h3>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    ...portfolioData.selectedProjects,
                    ...portfolioData.additionalFeaturedProjects,
                  ].map((proj) => (
                    <div
                      key={proj.id}
                      onClick={() => onSelectProject(proj)}
                      className="border border-white/12 bg-white/[0.02] p-4 hover:border-[#dc2626]/70 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                        <span className="text-[#dc2626]">
                          {proj.index} // {proj.period}
                        </span>
                        <span className="text-zinc-400">{proj.status}</span>
                      </div>
                      <h4 className="mt-2 font-[Oswald] text-lg font-semibold uppercase text-white">
                        {proj.title}
                      </h4>
                      <p className="mt-1 text-xs text-zinc-400 line-clamp-2">
                        {proj.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                    <FolderGit2 className="w-4 h-4" />
                    <span>PUBLIC SECURITY REPOSITORIES</span>
                  </div>
                  <div className="mt-4 divide-y divide-white/10 border border-white/10">
                    {portfolioData.publicRepositories.map((repo) => (
                      <a
                        key={repo.githubUrl}
                        href={repo.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 hover:bg-white/[0.03] transition-colors"
                      >
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span className="text-sm font-semibold text-white group-hover:text-[#f87171] transition-colors">
                              {repo.title}
                            </span>
                            <span className="text-[10px] uppercase tracking-wider text-[#dc2626]">
                              {repo.date}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-zinc-400">
                            {repo.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-zinc-300">
                          <span>{repo.tech}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#dc2626]" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Verified Credentials Modal */}
            {modal.kind === 'credentials' && (
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                  <Award className="w-4 h-4" />
                  <span>VERIFIED ARCHIVE // 12 CREDENTIALS</span>
                </div>
                <h3 className="mt-2 font-[Oswald] text-3xl font-semibold uppercase tracking-[0.03em] text-white">
                  CERTIFICATIONS, INTERNSHIPS &amp; CTFS
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {['All', 'Internship', 'CTF', 'Hackathon', 'Bootcamp'].map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setCredFilter(tab)}
                        className={`px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                          credFilter === tab
                            ? 'border-[#dc2626] bg-[#dc2626] text-white'
                            : 'border-white/15 bg-white/[0.02] text-zinc-300 hover:border-white/30'
                        }`}
                      >
                        {tab}
                      </button>
                    ),
                  )}
                </div>

                <div className="mt-5 space-y-3">
                  {portfolioData.credentials
                    .filter((c) => credFilter === 'All' || c.type === credFilter)
                    .map((cred) => (
                      <div
                        key={cred.title}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-white/10 bg-white/[0.02] p-4"
                      >
                        <div>
                          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em]">
                            <span className="text-[#dc2626]">{cred.type}</span>
                            <span className="text-zinc-500">&bull;</span>
                            <span className="text-zinc-400">{cred.date}</span>
                          </div>
                          <h4 className="mt-1 text-sm font-semibold text-white">
                            {cred.title}
                          </h4>
                          <p className="text-xs text-zinc-400">{cred.issuer}</p>
                          {cred.credentialId && (
                            <span className="mt-1.5 inline-block border border-white/10 bg-black/40 px-2 py-0.5 text-[10px] font-mono text-zinc-300">
                              ID: {cred.credentialId}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {cred.verifyUrl && (
                            <a
                              href={cred.verifyUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 border border-[#dc2626]/60 bg-[#dc2626]/10 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#f87171] hover:bg-[#dc2626] hover:text-white transition-colors"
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
                              className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-zinc-200 hover:border-white/40 transition-colors"
                            >
                              <span>PDF</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Technical Arsenal Modal */}
            {modal.kind === 'arsenal' && (
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                  <Shield className="w-4 h-4" />
                  <span>CAPABILITIES MATRIX // 21 MODULES</span>
                </div>
                <h3 className="mt-2 font-[Oswald] text-3xl font-semibold uppercase tracking-[0.03em] text-white">
                  TECHNICAL ARSENAL &amp; SECURITY TOOLBOX
                </h3>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {portfolioData.fullSkillArsenal.map((mod) => (
                    <div
                      key={mod.name}
                      className="border border-white/10 bg-white/[0.02] p-4"
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em]">
                        <span className="text-[#dc2626]">{mod.category}</span>
                        <span className="border border-white/15 px-2 py-0.5 text-zinc-300">
                          {mod.tag}
                        </span>
                      </div>
                      <h4 className="mt-2 text-sm font-semibold text-white">
                        {mod.name}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        {mod.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contact Modal */}
            {modal.kind === 'contact' && (
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                  <Mail className="w-4 h-4" />
                  <span>ESTABLISH UPLINK // DIRECT EMAIL</span>
                </div>
                <h3 className="mt-2 font-[Oswald] text-3xl font-semibold uppercase tracking-[0.03em] text-white">
                  MESSAGE DURGESH GAIKWAD
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Direct inbox: {portfolioData.contact.email}
                </p>

                <form onSubmit={handleMailtoSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-300 mb-1.5">
                        Your Name
                      </label>
                      <input
                        required
                        type="text"
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, name: e.target.value })
                        }
                        placeholder="Alex Mercer"
                        className="w-full border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#dc2626] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-300 mb-1.5">
                        Your Email
                      </label>
                      <input
                        required
                        type="email"
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, email: e.target.value })
                        }
                        placeholder="alex@company.com"
                        className="w-full border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#dc2626] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-300 mb-1.5">
                      Subject
                    </label>
                    <input
                      required
                      type="text"
                      value={contactForm.subject}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          subject: e.target.value,
                        })
                      }
                      placeholder="Security Internship / Pentest Collaboration"
                      className="w-full border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#dc2626] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          message: e.target.value,
                        })
                      }
                      placeholder="Share project scope, security collaboration, or role details..."
                      className="w-full border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#dc2626] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center gap-2.5 bg-[#dc2626] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#b91c1c] transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Compose via Email</span>
                    </motion.button>
                    {contactSent && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          Inquiry copied to clipboard &amp; mail window triggered.
                        </span>
                      </span>
                    )}
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

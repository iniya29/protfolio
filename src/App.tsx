import { useState, useEffect, FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  ACHIEVEMENTS,
  CERTIFICATIONS,
  CYCLING_ROLES,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  NAV_LINKS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  CertificationItem,
  ProjectItem,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroVisual } from './components/HeroVisual';
import { MotionReveal } from './components/MotionReveal';
import { ProjectArtwork } from './components/ProjectArtwork';
import { CertificateModal, ProjectModal } from './components/Modals';

type FormErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;

export default function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [skillFilter, setSkillFilter] = useState<string>('all');
  const [projectFilter, setProjectFilter] = useState<string>('all');

  const [modalProject, setModalProject] = useState<{
    project: ProjectItem | null;
    intent: 'github' | 'demo' | null;
  }>({ project: null, intent: null });
  const [modalCert, setModalCert] = useState<CertificationItem | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [formNotice, setFormNotice] = useState<'none' | 'unconfigured'>('none');

  // Animated cycling role headline
  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % CYCLING_ROLES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll progress, back-to-top visibility, and active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 480);

      const offset = scrollTop + 140;
      let current = 'home';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= offset) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validateContactForm = (): FormErrors => {
    const errors: FormErrors = {};
    if (formData.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (formData.subject.trim().length < 3) {
      errors.subject = 'Please add a short subject for your message.';
    }
    if (formData.message.trim().length < 10) {
      errors.message = 'Please write a message of at least 10 characters.';
    }
    return errors;
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors = validateContactForm();
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      setFormNotice('none');
      return;
    }
    // No backend email/SMTP service is configured: show transparent notice with working mailto & copy actions
    setFormNotice('unconfigured');
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Iniya,\n\n${formData.message.trim()}\n\nBest regards,\n${formData.name.trim()} (${formData.email.trim()})`,
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyMessageDraft = async () => {
    const text = `To: ${PROFILE.email}\nSubject: ${formData.subject.trim()}\nFrom: ${formData.name.trim()} <${formData.email.trim()}>\n\n${formData.message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const filteredSkillGroups =
    skillFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === skillFilter);

  const filteredProjects =
    projectFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

  return (
    <div className="min-h-screen bg-[#080B12] text-slate-100 relative overflow-x-clip">
      {/* Subtle Ambient Background Gradient Mesh */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-40 -left-24 w-[560px] h-[560px] rounded-full opacity-25 blur-[120px] animate-float-slow"
          style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.45), transparent 70%)' }}
        />
        <div
          className="absolute top-[38%] -right-32 w-[520px] h-[520px] rounded-full opacity-20 blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.42), transparent 70%)' }}
        />
        <div
          className="absolute -bottom-32 left-1/3 w-[480px] h-[480px] rounded-full opacity-15 blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(196,181,253,0.32), transparent 70%)' }}
        />
      </div>

      {/* Sticky Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigate={scrollToSection}
      />

      <main className="relative z-10">
        {/* 1. HERO SECTION */}
        <section id="home" className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Typographic Hierarchy & CTAs */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-sm sm:text-base font-medium text-blue-300 tracking-wide">
                  Hello, I&apos;m
                </p>

                <h1 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white text-balance">
                  <span className="accent-gradient-text">{PROFILE.name}</span>
                </h1>

                <p className="mt-3 text-base sm:text-lg font-medium text-slate-200 max-w-2xl">
                  {PROFILE.roleHeadline}
                </p>

                {/* Animated Cycling Role */}
                <div className="mt-4 h-7 flex items-center gap-2.5 text-sm sm:text-base text-lavender">
                  <span className="text-slate-400">Exploring as</span>
                  <div className="relative h-6 overflow-hidden flex items-center">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={CYCLING_ROLES[roleIndex]}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="font-semibold text-blue-200 whitespace-nowrap"
                      >
                        {CYCLING_ROLES[roleIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>

                <p className="mt-6 text-[15px] sm:text-base leading-relaxed text-slate-300 max-w-[64ch]">
                  {PROFILE.intro}
                </p>

                {/* Primary Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('projects')}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl accent-gradient-btn text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <span>Explore My Work</span>
                    <ArrowDown className="w-4 h-4" />
                  </button>

                  <a
                    href={PROFILE.resumeUrl}
                    download="Iniya_N_Resume.pdf"
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl glass-panel text-sm font-semibold text-slate-100 hover:border-blue-400/40 hover:text-white transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Download className="w-4 h-4 text-blue-300" />
                    <span>Download Resume</span>
                  </a>
                </div>

                {/* Social Links */}
                <div className="mt-8 flex flex-wrap items-center gap-5 pt-6 border-t border-slate-800/70">
                  <span className="text-xs font-medium text-slate-400">Connect</span>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Iniya N on LinkedIn"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-blue-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-md px-1.5 py-1"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                  <span aria-hidden="true" className="text-slate-700">
                    /
                  </span>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Iniya N on GitHub"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-lavender transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-md px-1.5 py-1"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Elegant Abstract Technology Visual */}
              <div className="lg:col-span-5 flex items-stretch">
                <HeroVisual />
              </div>
            </div>

            {/* Full-Width Key Academic & Participation Anchor Strip */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: 'Degree',
                  value: 'B.E. Computer Science & Engineering',
                },
                {
                  label: 'Batch',
                  value: '2025 – 2029 · Salem, India',
                },
                {
                  label: 'Virtual Internship',
                  value: '120 Hours · Cyber Security with AI',
                },
                {
                  label: 'Technical Events',
                  value: '36-Hr Hackathon & Paper Presentation',
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="glass-panel rounded-xl px-5 py-4 flex flex-col justify-between"
                >
                  <span className="text-xs text-slate-400">{item.label}</span>
                  <span className="mt-1 text-sm font-semibold text-slate-100 tabular-nums">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. ABOUT ME SECTION */}
        <section id="about" className="py-16 sm:py-20 border-t border-slate-800/60">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <MotionReveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <div className="lg:col-span-6 space-y-5">
                  <div>
                    <p className="text-xs font-medium text-blue-300">About</p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                      A Little About Me
                    </h2>
                  </div>

                  <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-slate-300 max-w-[65ch]">
                    <p>
                      I&apos;m currently pursuing B.E. Computer Science and Engineering at Knowledge
                      Institute of Technology, Salem. I am interested in Artificial Intelligence,
                      Cyber Security, Python Programming, and Web Development.
                    </p>
                    <p>
                      I actively participate in technical events, hackathons, workshops, and paper
                      presentations to improve my technical knowledge, creativity, and
                      problem-solving abilities.
                    </p>
                    <p>
                      I believe in continuous learning, exploring new technologies, and
                      transforming ideas into meaningful digital solutions.
                    </p>
                  </div>
                </div>

                {/* Three Clean Information Cards */}
                <div className="lg:col-span-6 grid grid-cols-1 gap-4">
                  {ABOUT_HIGHLIGHTS.map((card, idx) => {
                    const Icon =
                      idx === 0 ? GraduationCap : idx === 1 ? MapPin : Sparkles;
                    return (
                      <div
                        key={card.label}
                        className="glass-panel glass-panel-hover rounded-2xl p-6 flex items-start gap-4"
                      >
                        <div className="w-11 h-11 rounded-xl bg-blue-500/12 border border-blue-400/25 flex items-center justify-center text-blue-300 shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-slate-400">{card.label}</p>
                          <h3 className="mt-1 font-display text-lg font-semibold text-white">
                            {card.value}
                          </h3>
                          <p className="mt-1 text-sm text-slate-300">{card.detail}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* 3. TECHNICAL SKILLS SECTION */}
        <section id="skills" className="py-16 sm:py-20 border-t border-slate-800/60">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <MotionReveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <p className="text-xs font-medium text-blue-300">Capabilities &amp; Learning</p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                    Technical Skills &amp; Interests
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl">
                    Foundational programming and web skills alongside focused areas of ongoing exploration and technical study.
                  </p>
                </div>

                {/* Functional Category Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter technical skills"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-900/80 border border-slate-800 self-start md:self-auto overflow-x-auto max-w-full"
                >
                  {[
                    { id: 'all', label: 'All Areas' },
                    { id: 'programming', label: 'Programming' },
                    { id: 'web', label: 'Web Dev' },
                    { id: 'interests', label: 'Interests' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={skillFilter === tab.id}
                      onClick={() => setSkillFilter(tab.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        skillFilter === tab.id
                          ? 'bg-blue-600/25 text-blue-100 border border-blue-400/35'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
                {filteredSkillGroups.map((group) => {
                  const GroupIcon =
                    group.id === 'programming'
                      ? Code2
                      : group.id === 'web'
                      ? BookOpen
                      : ShieldCheck;
                  return (
                    <div
                      key={group.id}
                      className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col"
                    >
                      <div className="flex items-center gap-3 pb-4 border-b border-slate-800/80">
                        <div className="w-10 h-10 rounded-xl bg-violet-500/12 border border-violet-400/25 flex items-center justify-center text-lavender shrink-0">
                          <GroupIcon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-white">
                            {group.category}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-4 text-sm text-slate-400">{group.summary}</p>

                      <ul className="mt-5 space-y-4">
                        {group.items.map((skill) => (
                          <li
                            key={skill.name}
                            className="pb-3.5 border-b border-slate-800/60 last:border-b-0 last:pb-0"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-[15px] font-semibold text-slate-100">
                                {skill.name}
                              </span>
                              <span className="text-xs font-medium text-blue-300/90 whitespace-nowrap shrink-0">
                                Active Focus
                              </span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-slate-400">
                              {skill.context}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* 4. PROJECTS SHOWCASE */}
        <section id="projects" className="py-16 sm:py-20 border-t border-slate-800/60">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <MotionReveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <p className="text-xs font-medium text-blue-300">Selected Projects</p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                    Projects &amp; Prototypes
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl">
                    Practical software and hardware-assisted concepts built to address career readiness, patient medication support, and academic administration.
                  </p>
                </div>

                {/* Project Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter projects"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-900/80 border border-slate-800 self-start md:self-auto overflow-x-auto max-w-full"
                >
                  {['all', 'Web & Career', 'AI & Hardware', 'Academic Systems'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={projectFilter === cat}
                      onClick={() => setProjectFilter(cat)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        projectFilter === cat
                          ? 'bg-blue-600/25 text-blue-100 border border-blue-400/35'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      {cat === 'all' ? 'All Projects' : cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="glass-panel glass-panel-hover rounded-2xl flex flex-col overflow-hidden"
                  >
                    <ProjectArtwork id={project.id} />

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-medium text-slate-400">
                          {project.category} · {project.subtitle}
                        </p>
                        <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                          {project.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                          {project.description}
                        </p>

                        <div className="mt-5">
                          <p className="text-xs font-semibold text-slate-400 mb-2">
                            Core Capabilities
                          </p>
                          <ul className="space-y-1.5 text-xs sm:text-[13px] text-slate-300">
                            {project.features.map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-6 pt-5 border-t border-slate-800/80 space-y-4">
                        {/* Unboxed Metadata Technology Stack */}
                        <p className="text-xs font-mono text-blue-200/90">
                          {project.technologies.join(' · ')}
                        </p>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setModalProject({ project, intent: 'github' })}
                            className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-700/80 bg-slate-900/60 text-xs font-semibold text-slate-200 hover:text-white hover:border-slate-500 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setModalProject({ project, intent: 'demo' })}
                            className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl accent-gradient-btn text-xs font-semibold text-white transition-all cursor-pointer whitespace-nowrap"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* 5. EXPERIENCE & EDUCATION TIMELINE */}
        <section id="experience" className="py-16 sm:py-20 border-t border-slate-800/60">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <MotionReveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
                {/* Experience & Learning */}
                <div className="lg:col-span-6">
                  <p className="text-xs font-medium text-blue-300">Internship &amp; Training</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                    Experience &amp; Learning
                  </h2>

                  <div className="mt-8 relative pl-6">
                    <div
                      aria-hidden="true"
                      className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-blue-400/70 via-violet-400/40 to-transparent"
                    />

                    {EXPERIENCE_ITEMS.map((exp) => (
                      <div key={exp.role} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full bg-[#080B12] border-2 border-blue-400"
                        />
                        <div className="glass-panel rounded-2xl p-6 sm:p-7">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                            <span className="font-medium text-blue-300">{exp.organization}</span>
                            <span className="font-mono tabular-nums">{exp.duration}</span>
                          </div>

                          <h3 className="mt-2 font-display text-xl font-bold text-white">
                            {exp.role}
                          </h3>
                          <p className="mt-1 text-xs font-mono tabular-nums text-slate-400">
                            {exp.exactSpan}
                          </p>

                          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                            {exp.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <Briefcase className="w-4 h-4 text-lavender shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education Timeline */}
                <div id="education" className="lg:col-span-6">
                  <p className="text-xs font-medium text-lavender">Academic Foundation</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                    Education
                  </h2>

                  <div className="mt-8 relative pl-6">
                    <div
                      aria-hidden="true"
                      className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-violet-400/70 via-blue-400/40 to-transparent"
                    />

                    {EDUCATION_ITEMS.map((edu) => (
                      <div key={edu.degree} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full bg-[#080B12] border-2 border-violet-400"
                        />
                        <div className="glass-panel rounded-2xl p-6 sm:p-7">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                            <span className="font-medium text-lavender">{edu.location}</span>
                            <span className="font-mono tabular-nums">{edu.duration}</span>
                          </div>

                          <h3 className="mt-2 font-display text-xl font-bold text-white">
                            {edu.degree}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-blue-200">
                            {edu.institution}
                          </p>

                          <p className="mt-4 text-sm leading-relaxed text-slate-300">
                            {edu.details}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* 6. ACHIEVEMENTS & PARTICIPATION */}
        <section id="achievements" className="py-16 sm:py-20 border-t border-slate-800/60">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <MotionReveal>
              <div>
                <p className="text-xs font-medium text-blue-300">Events &amp; Recognition</p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                  Achievements &amp; Participation
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl">
                  Active engagement in national hackathons, engineering awards, paper presentations, and intercollegiate workshops.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                {ACHIEVEMENTS.map((item) => (
                  <div
                    key={item.id}
                    className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="text-xs text-slate-400">
                          <span className="text-blue-300 font-medium">{item.category}</span>
                          <span aria-hidden="true" className="mx-2">
                            ·
                          </span>
                          <span className="font-mono tabular-nums">{item.date}</span>
                        </div>
                        <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-300 shrink-0">
                          <Trophy className="w-4 h-4" />
                        </div>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-lavender/90">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* 7. CERTIFICATIONS GALLERY */}
        <section id="certifications" className="py-16 sm:py-20 border-t border-slate-800/60">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <MotionReveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-blue-300">Credentials</p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                    Certifications
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl">
                    Verified participation and completion records across virtual internships, hackathons, and technical symposia.
                  </p>
                </div>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-blue-300 hover:text-blue-200 transition-colors whitespace-nowrap shrink-0"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Resume Record</span>
                </a>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.id}
                    className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
                  >
                    {/* Subtle geometric corner seal motif */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full border border-blue-400/15"
                    />

                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                        <span>{cert.durationOrType}</span>
                        <span className="font-mono tabular-nums text-blue-300">{cert.date}</span>
                      </div>

                      <div className="mt-4 flex items-start gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-violet-500/12 border border-violet-400/25 flex items-center justify-center text-lavender shrink-0">
                          <Award className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold text-white leading-snug">
                            {cert.title}
                          </h3>
                          {cert.subtitle && (
                            <p className="mt-0.5 text-xs font-medium text-blue-200/90">
                              {cert.subtitle}
                            </p>
                          )}
                          <p className="mt-1.5 text-sm text-slate-400">{cert.issuer}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-4">
                      <span className="text-xs text-slate-400">Credential Preview</span>
                      <button
                        type="button"
                        onClick={() => setModalCert(cert)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 bg-slate-900/70 text-xs font-semibold text-slate-100 hover:border-blue-400/50 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>View Certificate</span>
                        <ExternalLink className="w-3.5 h-3.5 text-blue-300" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* 8. CONTACT SECTION */}
        <section id="contact" className="py-16 sm:py-20 border-t border-slate-800/60">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <MotionReveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Left Column: Direct Details */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <p className="text-xs font-medium text-blue-300">Get In Touch</p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                      Let&apos;s Build Something Amazing Together
                    </h2>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                      I&apos;m always interested in learning, collaborating, exploring new
                      technologies, and connecting with people who share a passion for innovation.
                    </p>
                  </div>

                  <div className="space-y-3.5 pt-2">
                    <div className="glass-panel rounded-xl p-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-lg bg-blue-500/12 border border-blue-400/25 flex items-center justify-center text-blue-300 shrink-0">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-slate-400">Email</p>
                          <a
                            href={`mailto:${PROFILE.email}`}
                            className="text-sm font-medium text-slate-100 hover:text-blue-300 transition-colors truncate block"
                          >
                            {PROFILE.email}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="px-3 py-1.5 rounded-lg border border-slate-700/80 text-xs font-medium text-slate-300 hover:text-white hover:border-slate-500 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-blue-300" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="glass-panel rounded-xl p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-violet-500/12 border border-violet-400/25 flex items-center justify-center text-lavender shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Location</p>
                        <p className="text-sm font-medium text-slate-100">{PROFILE.location}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3.5">
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-panel glass-panel-hover rounded-xl p-4 flex items-center gap-3"
                      >
                        <Linkedin className="w-4 h-4 text-blue-300 shrink-0" />
                        <span className="text-sm font-medium text-slate-100">LinkedIn</span>
                      </a>
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-panel glass-panel-hover rounded-xl p-4 flex items-center gap-3"
                      >
                        <Github className="w-4 h-4 text-lavender shrink-0" />
                        <span className="text-sm font-medium text-slate-100">GitHub</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Column: Validated Contact Form */}
                <div className="lg:col-span-7">
                  <form
                    onSubmit={handleFormSubmit}
                    noValidate
                    className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-slate-300 mb-2"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, name: e.target.value }));
                            if (formErrors.name) {
                              setFormErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                          placeholder="Your name"
                          className="w-full px-4 py-2.5 rounded-xl bg-[#080B12]/90 border border-slate-700/80 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors"
                          aria-invalid={Boolean(formErrors.name)}
                        />
                        {formErrors.name && (
                          <p className="mt-1.5 text-xs text-amber-300">{formErrors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-slate-300 mb-2"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, email: e.target.value }));
                            if (formErrors.email) {
                              setFormErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                          placeholder="you@example.com"
                          className="w-full px-4 py-2.5 rounded-xl bg-[#080B12]/90 border border-slate-700/80 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors"
                          aria-invalid={Boolean(formErrors.email)}
                        />
                        {formErrors.email && (
                          <p className="mt-1.5 text-xs text-amber-300">{formErrors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-medium text-slate-300 mb-2"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, subject: e.target.value }));
                          if (formErrors.subject) {
                            setFormErrors((prev) => ({ ...prev, subject: undefined }));
                          }
                        }}
                        placeholder="Internship opportunity, hackathon collaboration, or question"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#080B12]/90 border border-slate-700/80 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors"
                        aria-invalid={Boolean(formErrors.subject)}
                      />
                      {formErrors.subject && (
                        <p className="mt-1.5 text-xs text-amber-300">{formErrors.subject}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-slate-300 mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, message: e.target.value }));
                          if (formErrors.message) {
                            setFormErrors((prev) => ({ ...prev, message: undefined }));
                          }
                        }}
                        placeholder="Write your message here..."
                        className="w-full px-4 py-2.5 rounded-xl bg-[#080B12]/90 border border-slate-700/80 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors resize-y"
                        aria-invalid={Boolean(formErrors.message)}
                      />
                      {formErrors.message && (
                        <p className="mt-1.5 text-xs text-amber-300">{formErrors.message}</p>
                      )}
                    </div>

                    {formNotice === 'unconfigured' && (
                      <div
                        role="status"
                        className="rounded-xl border border-blue-400/35 bg-blue-500/10 p-4 space-y-3"
                      >
                        <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                          <Info className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-white">
                              Email delivery service is not configured yet
                            </p>
                            <p className="mt-1 text-slate-300">
                              Your message was validated, but this static site does not have an active backend mailer configured. You can send your drafted message directly using your email app or copy it below.
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 pl-6">
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg accent-gradient-btn text-xs font-semibold text-white"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Open in Email App</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyMessageDraft}
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-700 bg-slate-900/70 text-xs font-medium text-slate-200 hover:text-white cursor-pointer"
                          >
                            {copiedDraft ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-blue-300" />
                                <span>Draft Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy Draft</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <span className="text-xs text-slate-400">
                        Direct email: {PROFILE.email}
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl accent-gradient-btn text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </MotionReveal>
          </div>
        </section>
      </main>

      {/* 9. FOOTER */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-[#060910]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="font-display text-lg font-bold tracking-tight text-white">
                {PROFILE.name}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Building. Learning. Innovating.
              </p>
            </div>

            <div className="flex items-center gap-5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-sm text-slate-400 hover:text-blue-300 transition-colors inline-flex items-center gap-2"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-sm text-slate-400 hover:text-lavender transition-colors inline-flex items-center gap-2"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Iniya N"
                className="text-sm text-slate-400 hover:text-white transition-colors inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
            <p>Copyright © 2026 Iniya N. All Rights Reserved.</p>
            <p>Salem, Tamil Nadu, India</p>
          </div>
        </div>
      </footer>

      {/* Back-to-Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-xl glass-panel border border-blue-400/35 text-slate-100 hover:text-white hover:border-blue-400 flex items-center justify-center shadow-lg shadow-black/50 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Interactive Modals */}
      <ProjectModal
        project={modalProject.project}
        intent={modalProject.intent}
        onClose={() => setModalProject({ project: null, intent: null })}
        onContact={() => scrollToSection('contact')}
      />

      <CertificateModal
        certificate={modalCert}
        onClose={() => setModalCert(null)}
      />
    </div>
  );
}

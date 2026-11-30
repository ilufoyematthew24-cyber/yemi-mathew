import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Layers,
  Menu,
  Send,
  X,
} from 'lucide-react';
import {
  PORTFOLIO_DATA,
  type ProjectItem,
} from './data/portfolioData';
import { Interactive3DCanvas } from './components/Interactive3DCanvas';
import { ProjectArtwork } from './components/ProjectArtwork';
import { CaseStudyModal } from './components/CaseStudyModal';

type SkillFilter = 'all' | 'product' | 'visual';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');
  const [showcaseModes, setShowcaseModes] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    PORTFOLIO_DATA.showcase3d.forEach((item) => {
      initial[item.id] = item.shape === 'gyro';
    });
    return initial;
  });
  const [portraitError, setPortraitError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -500, y: -500 });

  // Contact form state
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [projectType, setProjectType] = useState('Product & UI/UX Design');
  const [timeline, setTimeline] = useState('Within 1 Month');
  const [projectBrief, setProjectBrief] = useState('');
  const [formFeedback, setFormFeedback] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  const filteredSkills =
    skillFilter === 'all'
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((s) => s.category === skillFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopiedEmail(true);
    } catch {
      setCopiedEmail(true);
    }
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const handleCvClick = () => {
    if (!PORTFOLIO_DATA.profile.cvUrl) {
      setFormFeedback(
        'CV file placeholder active: Add your PDF URL in src/data/portfolioData.ts (profile.cvUrl) to enable direct download.'
      );
      return;
    }
    const link = document.createElement('a');
    link.href = PORTFOLIO_DATA.profile.cvUrl;
    link.download = 'Matthew-Yemi-CV.pdf';
    link.click();
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = clientName.trim();
    const trimmedEmail = clientEmail.trim();
    const trimmedMsg = projectBrief.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setFormFeedback('Please complete your name, email address, and project details.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry: ${projectType} (${trimmedName})`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nScope: ${projectType}\nTimeline: ${timeline}\n\nProject Brief:\n${trimmedMsg}`
    );

    setFormFeedback(
      `Thank you, ${trimmedName}. Your inquiry is formatted and ready—opening your mail client or connect directly at ${PORTFOLIO_DATA.profile.email}.`
    );

    window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}?subject=${subject}&body=${body}`;
    setClientName('');
    setClientEmail('');
    setProjectBrief('');
  };

  return (
    <div id="top" className="relative min-h-screen bg-[#060708] text-[#F4F5F0]">
      {/* Subtle Ambient Background Grid & Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(244,245,240,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,245,240,0.025) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(circle at 50% 25%, black 25%, transparent 85%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -right-[10vw] -top-[20vh] z-0 h-[60vw] max-h-[780px] w-[60vw] max-w-[780px]"
        style={{
          background:
            'radial-gradient(circle, rgba(184, 255, 59, 0.065) 0%, rgba(6, 7, 8, 0) 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed z-[1] hidden h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          background: 'radial-gradient(circle, rgba(184, 255, 59, 0.055) 0%, transparent 65%)',
        }}
      />

      {/* Top Navigation — Strict 3-Zone Contract */}
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#0D0F12]/80 py-3 backdrop-blur-lg'
            : 'py-4'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-8 px-5 md:px-10">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 font-display text-lg font-extrabold tracking-tight text-[#F4F5F0]"
          >
            Matthew Yemi
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
            <a
              href="#about"
              className="whitespace-nowrap shrink-0 text-sm text-[#9A9F98] transition-colors hover:text-[#F4F5F0]"
            >
              About
            </a>
            <a
              href="#work"
              className="whitespace-nowrap shrink-0 text-sm text-[#9A9F98] transition-colors hover:text-[#F4F5F0]"
            >
              Work
            </a>
            <a
              href="#process"
              className="whitespace-nowrap shrink-0 text-sm text-[#9A9F98] transition-colors hover:text-[#F4F5F0]"
            >
              Process
            </a>
            <a
              href="#skills"
              className="whitespace-nowrap shrink-0 text-sm text-[#9A9F98] transition-colors hover:text-[#F4F5F0]"
            >
              Skills
            </a>
            <a
              href="#showcase-3d"
              className="whitespace-nowrap shrink-0 text-sm text-[#9A9F98] transition-colors hover:text-[#F4F5F0]"
            >
              3D Lab
            </a>
          </nav>

          {/* Zone 3: Primary CTA + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden whitespace-nowrap shrink-0 rounded-full bg-[#B8FF3B] px-5 py-2.5 text-xs font-semibold text-[#060708] transition-transform duration-200 hover:-translate-y-0.5 md:inline-flex"
            >
              Let&apos;s Talk
            </a>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-[#F4F5F0] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 flex flex-col justify-center gap-6 bg-[#060708]/95 px-8 backdrop-blur-xl md:hidden">
          {[
            { href: '#about', label: 'About' },
            { href: '#work', label: 'Selected Work' },
            { href: '#process', label: 'Process' },
            { href: '#skills', label: 'Skills' },
            { href: '#showcase-3d', label: '3D Showcase' },
            { href: '#experience', label: 'Experience' },
            { href: '#contact', label: "Let's Work Together", accent: true },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`font-display text-3xl font-bold ${
                item.accent ? 'text-[#B8FF3B]' : 'text-[#F4F5F0]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}

      <main className="relative z-[2]">
        {/* 1. HERO SECTION */}
        <section className="flex min-h-[92svh] items-center pb-16 pt-28 md:pt-32">
          <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12">
            {/* Left Copy Column */}
            <div className="lg:col-span-7">
              <div className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-[#9A9F98]">
                <span className="text-[#B8FF3B]">{PORTFOLIO_DATA.profile.availability}</span>
                <span aria-hidden="true">·</span>
                <span>{PORTFOLIO_DATA.profile.location}</span>
              </div>

              <h1 className="max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-[#F4F5F0] sm:text-5xl lg:text-[4.25rem]">
                Designing Digital Experiences That{' '}
                <span className="text-[#B8FF3B]">Make Life Easier.</span>
              </h1>

              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#9A9F98] sm:text-lg">
                I&apos;m Matthew Yemi, a Product Designer and 3D Designer passionate about
                transforming complex problems into intuitive, meaningful, and visually engaging
                digital experiences.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="inline-flex whitespace-nowrap shrink-0 items-center gap-2.5 rounded-full bg-[#B8FF3B] px-7 py-3.5 text-sm font-semibold text-[#060708] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(184,255,59,0.22)]"
                >
                  View My Work
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex whitespace-nowrap shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-[#F4F5F0] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.08]"
                >
                  Let&apos;s Work Together
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6 font-mono text-xs text-[#9A9F98]">
                <span>Product Design</span>
                <span className="text-[#B8FF3B]" aria-hidden="true">
                  /
                </span>
                <span>UI/UX Design</span>
                <span className="text-[#B8FF3B]" aria-hidden="true">
                  /
                </span>
                <span>3D Design</span>
              </div>
            </div>

            {/* Right Interactive 3D & Portrait Stage */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[4/4.6] w-full max-w-[460px] overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-b from-[#13171C] to-[#090B0E] shadow-2xl">
                <div className="pointer-events-none absolute left-5 right-5 top-4 z-10 flex items-center justify-between font-mono text-[11px] text-[#9A9F98]">
                  <span>Interactive 3D · Drag to orbit</span>
                  <span>Spline &amp; WebGL Study</span>
                </div>

                <Interactive3DCanvas
                  shape="torusKnot"
                  accent="#B8FF3B"
                  wireframe={false}
                  ariaLabel="Interactive 3D kinetic sculpture"
                />

                {/* Matthew Yemi Portrait Lockup */}
                <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center gap-3.5 rounded-2xl border border-white/15 bg-[#0B0D10]/85 p-3 backdrop-blur-md">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#B8FF3B]/40 bg-[#171B20]">
                    {PORTFOLIO_DATA.profile.portraitUrl && !portraitError ? (
                      <img
                        src={PORTFOLIO_DATA.profile.portraitUrl}
                        alt="Matthew Yemi studio portrait"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitError(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="grid h-full w-full place-items-center bg-[#1B211A] font-display text-sm font-bold text-[#B8FF3B]">
                        MY
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <strong className="block truncate font-display text-sm font-bold text-[#F4F5F0]">
                      {PORTFOLIO_DATA.profile.name}
                    </strong>
                    <span className="mt-0.5 block truncate font-mono text-[11px] text-[#9A9F98]">
                      Product · UI/UX · 3D Designer
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT ME */}
        <section id="about" className="border-t border-white/10 py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10">
            <p className="mb-4 font-mono text-xs tracking-wider text-[#B8FF3B]">01. About Me</p>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <h2 className="text-balance font-display text-2xl font-bold leading-snug text-[#F4F5F0] sm:text-3xl lg:text-4xl">
                  A creative problem solver bridging human-centered product thinking with visual
                  storytelling and 3D craft.
                </h2>
              </div>

              <div className="space-y-5 lg:col-span-7">
                <p className="max-w-[65ch] text-base leading-relaxed text-[#9A9F98]">
                  I approach digital product design as an exercise in clarity. Every interface sits
                  at the intersection of user intent, business logic, and emotion—my role is to
                  strip away friction so people can accomplish meaningful tasks effortlessly.
                </p>
                <p className="max-w-[65ch] text-base leading-relaxed text-[#9A9F98]">
                  Combining structured design thinking, grounded user research, scalable design
                  systems, and spatial 3D design, I partner with forward-looking founders, product
                  teams, and startups from Nigeria and across global remote teams to ship products
                  that feel intuitive, tactile, and memorable.
                </p>

                <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
                  <div className="rounded-[18px] border border-white/10 bg-[#0D0F12] p-6">
                    <h3 className="mb-2 font-display text-base font-bold text-[#F4F5F0]">
                      Design Thinking &amp; Research
                    </h3>
                    <p className="text-sm leading-relaxed text-[#9A9F98]">
                      Turning ambiguous user pain points into structured journeys, clear
                      architectures, and testable prototypes.
                    </p>
                  </div>
                  <div className="rounded-[18px] border border-white/10 bg-[#0D0F12] p-6">
                    <h3 className="mb-2 font-display text-base font-bold text-[#F4F5F0]">
                      Visual Storytelling &amp; 3D
                    </h3>
                    <p className="text-sm leading-relaxed text-[#9A9F98]">
                      Elevating interfaces with refined typography, micro-interactions, and spatial
                      3D assets crafted in Spline.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SELECTED WORK */}
        <section id="work" className="border-t border-white/10 py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mb-3 font-mono text-xs tracking-wider text-[#B8FF3B]">
                  02. Selected Work
                </p>
                <h2 className="font-display text-3xl font-bold text-[#F4F5F0] sm:text-4xl lg:text-5xl">
                  Product Case Studies
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm leading-relaxed text-[#9A9F98] sm:text-base">
                End-to-end UX research, architecture, wireframes, design systems, and
                high-fidelity prototypes. Select any project to inspect the complete case study.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {PORTFOLIO_DATA.projects.map((project) => (
                <article
                  key={project.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open case study for ${project.name}`}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className={`group cursor-pointer overflow-hidden rounded-[26px] border border-white/10 bg-[#0D0F12] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B8FF3B]/40 ${
                    project.featured
                      ? 'grid grid-cols-1 lg:col-span-12 lg:grid-cols-12'
                      : 'flex flex-col lg:col-span-6'
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-[#0B0D10] ${
                      project.featured
                        ? 'min-h-[260px] border-b border-white/10 lg:col-span-7 lg:min-h-[400px] lg:border-b-0 lg:border-r'
                        : 'h-[270px] border-b border-white/10'
                    }`}
                  >
                    <ProjectArtwork
                      theme={project.previewTheme}
                      accent={project.accentColor}
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div
                    className={`flex flex-col justify-between gap-6 p-6 md:p-8 ${
                      project.featured ? 'lg:col-span-5' : 'flex-1'
                    }`}
                  >
                    <div>
                      <p className="mb-2 font-mono text-xs text-[#9A9F98]">
                        <span className="text-[#B8FF3B]">{project.index}</span>
                        <span className="mx-2" aria-hidden="true">
                          ·
                        </span>
                        <span>{project.category}</span>
                      </p>
                      <h3 className="mb-3 font-display text-2xl font-bold text-[#F4F5F0] md:text-3xl">
                        {project.name} — {project.tagline}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#9A9F98] md:text-[15px]">
                        {project.summary}
                      </p>
                    </div>

                    <div>
                      <div className="grid grid-cols-2 gap-4 border-y border-white/10 py-4 text-xs">
                        <div>
                          <span className="mb-1 block font-mono uppercase text-[#646963]">
                            Role
                          </span>
                          <span className="font-medium text-[#F4F5F0]">{project.role}</span>
                        </div>
                        <div>
                          <span className="mb-1 block font-mono uppercase text-[#646963]">
                            Tools
                          </span>
                          <span className="font-medium text-[#F4F5F0]">{project.tools}</span>
                        </div>
                      </div>

                      <div className="mt-5 inline-flex items-center gap-2.5 text-sm font-semibold text-[#F4F5F0]">
                        <span>Read Case Study</span>
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-white/[0.06] transition-all duration-200 group-hover:translate-x-1 group-hover:bg-[#B8FF3B] group-hover:text-[#060708]">
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. MY DESIGN PROCESS */}
        <section id="process" className="border-t border-white/10 py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mb-3 font-mono text-xs tracking-wider text-[#B8FF3B]">
                  03. Methodology
                </p>
                <h2 className="font-display text-3xl font-bold text-[#F4F5F0] sm:text-4xl lg:text-5xl">
                  My Design Process
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm leading-relaxed text-[#9A9F98] sm:text-base">
                A repeatable, collaborative framework tailored to uncover real user needs and
                iterate toward resilient solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PORTFOLIO_DATA.process.map((step) => (
                <div
                  key={step.num}
                  className="rounded-[18px] border border-white/10 bg-[#0D0F12] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#B8FF3B]/35"
                >
                  <p className="mb-4 font-mono text-xs tabular-nums text-[#B8FF3B]">
                    Step {step.num}
                  </p>
                  <h3 className="mb-2.5 font-display text-xl font-bold text-[#F4F5F0]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9A9F98]">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SKILLS & EXPERTISE */}
        <section id="skills" className="border-t border-white/10 py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mb-3 font-mono text-xs tracking-wider text-[#B8FF3B]">
                  04. Capabilities
                </p>
                <h2 className="font-display text-3xl font-bold text-[#F4F5F0] sm:text-4xl lg:text-5xl">
                  Skills &amp; Expertise
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm leading-relaxed text-[#9A9F98] sm:text-base">
                Multidisciplinary capabilities spanning UX strategy, component systems, interaction
                craft, and 3D spatial exploration.
              </p>
            </div>

            {/* Interactive Filter Controls */}
            <div
              role="tablist"
              aria-label="Skill Categories"
              className="mb-8 inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#0D0F12] p-1.5"
            >
              {[
                { id: 'all', label: 'All Capabilities' },
                { id: 'product', label: 'Product & UX' },
                { id: 'visual', label: '3D & Visual Craft' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={skillFilter === tab.id}
                  onClick={() => setSkillFilter(tab.id as SkillFilter)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-4 py-2 font-mono text-xs transition-colors ${
                    skillFilter === tab.id
                      ? 'bg-[#B8FF3B] font-semibold text-[#060708]'
                      : 'text-[#9A9F98] hover:text-[#F4F5F0]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex flex-col gap-3 rounded-[18px] border border-white/10 bg-[#0D0F12] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B8FF3B]/35 hover:bg-[#13171C]"
                >
                  <div className="grid h-9 w-9 place-items-center rounded-[10px] border border-[#B8FF3B]/25 bg-[#B8FF3B]/10 text-[#B8FF3B]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#F4F5F0]">
                      {skill.name}
                    </h3>
                    <span className="mt-0.5 block font-mono text-xs text-[#646963]">
                      {skill.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. 3D DESIGN SHOWCASE */}
        <section id="showcase-3d" className="border-t border-white/10 py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mb-3 font-mono text-xs tracking-wider text-[#B8FF3B]">
                  05. Spatial Lab
                </p>
                <h2 className="font-display text-3xl font-bold text-[#F4F5F0] sm:text-4xl lg:text-5xl">
                  3D Design Showcase
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm leading-relaxed text-[#9A9F98] sm:text-base">
                Interactive 3D explorations spanning sculptural objects, abstract compositions,
                product renders, and spatial UI studies. Drag any viewport to rotate.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {PORTFOLIO_DATA.showcase3d.map((item) => {
                const isWire = Boolean(showcaseModes[item.id]);
                return (
                  <article
                    key={item.id}
                    className="flex flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#0D0F12]"
                  >
                    <div
                      className="relative h-[300px] border-b border-white/10"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 45%, #161A21 0%, #090B0E 75%)',
                      }}
                    >
                      <Interactive3DCanvas
                        shape={item.shape}
                        accent={item.accent}
                        wireframe={isWire}
                        ariaLabel={`${item.title} interactive 3D render`}
                      />
                      <div className="absolute right-4 top-4 flex gap-1.5 rounded-lg border border-white/10 bg-[#060708]/80 p-1 backdrop-blur-sm">
                        <button
                          type="button"
                          onClick={() =>
                            setShowcaseModes((prev) => ({ ...prev, [item.id]: false }))
                          }
                          className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                            !isWire
                              ? 'bg-[#B8FF3B] font-semibold text-[#060708]'
                              : 'text-[#9A9F98] hover:text-[#F4F5F0]'
                          }`}
                        >
                          Solid
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setShowcaseModes((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                            isWire
                              ? 'bg-[#B8FF3B] font-semibold text-[#060708]'
                              : 'text-[#9A9F98] hover:text-[#F4F5F0]'
                          }`}
                        >
                          Wireframe
                        </button>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="mb-1.5 font-mono text-xs text-[#B8FF3B]">{item.category}</p>
                      <h3 className="mb-1.5 font-display text-xl font-bold text-[#F4F5F0]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#9A9F98]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. EXPERIENCE & EDUCATION */}
        <section id="experience" className="border-t border-white/10 py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mb-3 font-mono text-xs tracking-wider text-[#B8FF3B]">
                  06. Background
                </p>
                <h2 className="font-display text-3xl font-bold text-[#F4F5F0] sm:text-4xl lg:text-5xl">
                  Experience &amp; Education
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm leading-relaxed text-[#9A9F98] sm:text-base">
                Verified studio positioning paired with clearly marked editable placeholders ready
                for your exact career and academic records.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
              {/* Experience Column */}
              <div>
                <h3 className="mb-6 border-b border-white/10 pb-3 font-mono text-xs uppercase tracking-widest text-[#9A9F98]">
                  Experience
                </h3>
                <div className="space-y-4">
                  {PORTFOLIO_DATA.experience.work.map((item) => (
                    <div
                      key={item.title + item.period}
                      className={`rounded-[18px] bg-[#0D0F12] p-6 ${
                        item.verified
                          ? 'border border-white/10'
                          : 'border border-dashed border-white/20'
                      }`}
                    >
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                        <span className="text-[#B8FF3B]">{item.period}</span>
                        <span className={item.verified ? 'text-[#B8FF3B]' : 'text-[#646963]'}>
                          {item.verified ? 'Verified' : 'Editable Placeholder'}
                        </span>
                      </div>
                      <h4 className="mb-1 font-display text-lg font-bold text-[#F4F5F0]">
                        {item.title}
                      </h4>
                      <p className="mb-2 text-sm text-[#9A9F98]">{item.org}</p>
                      <p className="text-sm leading-relaxed text-[#646963]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education Column */}
              <div>
                <h3 className="mb-6 border-b border-white/10 pb-3 font-mono text-xs uppercase tracking-widest text-[#9A9F98]">
                  Education &amp; Certifications
                </h3>
                <div className="space-y-4">
                  {PORTFOLIO_DATA.experience.education.map((item) => (
                    <div
                      key={item.title + item.period}
                      className={`rounded-[18px] bg-[#0D0F12] p-6 ${
                        item.verified
                          ? 'border border-white/10'
                          : 'border border-dashed border-white/20'
                      }`}
                    >
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                        <span className="text-[#B8FF3B]">{item.period}</span>
                        <span className={item.verified ? 'text-[#B8FF3B]' : 'text-[#646963]'}>
                          {item.verified ? 'Verified' : 'Editable Placeholder'}
                        </span>
                      </div>
                      <h4 className="mb-1 font-display text-lg font-bold text-[#F4F5F0]">
                        {item.title}
                      </h4>
                      <p className="mb-2 text-sm text-[#9A9F98]">{item.org}</p>
                      <p className="text-sm leading-relaxed text-[#646963]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. CONTACT SECTION */}
        <section id="contact" className="border-t border-white/10 py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10">
            <div className="grid grid-cols-1 gap-10 rounded-[26px] border border-white/10 bg-gradient-to-br from-[#101318] to-[#090B0E] p-7 md:p-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="mb-3 font-mono text-xs tracking-wider text-[#B8FF3B]">
                  07. Let&apos;s Collaborate
                </p>
                <h2 className="mb-4 text-balance font-display text-3xl font-bold text-[#F4F5F0] md:text-4xl">
                  Have a project in mind? Let&apos;s create something meaningful.
                </h2>
                <p className="max-w-[44ch] text-sm leading-relaxed text-[#9A9F98] md:text-base">
                  Available for product design roles, freelance UI/UX engagements, design system
                  sprints, and 3D visual direction worldwide.
                </p>

                <div className="my-7">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy Email Address"
                    className="flex w-full items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-left transition-colors hover:border-[#B8FF3B]/40 hover:bg-white/[0.05]"
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] text-[#646963]">
                        Email (Click to Copy)
                      </span>
                      <strong className="block truncate text-sm font-semibold text-[#F4F5F0]">
                        {PORTFOLIO_DATA.profile.email}
                      </strong>
                    </div>
                    <span className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 font-mono text-xs text-[#9A9F98]">
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#B8FF3B]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </span>
                  </button>
                </div>

                <div className="mb-7 flex flex-wrap gap-2.5">
                  {PORTFOLIO_DATA.profile.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-[#9A9F98] transition-colors hover:border-[#B8FF3B]/40 hover:text-[#F4F5F0]"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleCvClick}
                  className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-[#F4F5F0] transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </button>
              </div>

              {/* Project Inquiry Form */}
              <form
                onSubmit={handleContactSubmit}
                noValidate
                className="flex flex-col gap-4 lg:col-span-7"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="clientName"
                      className="mb-1.5 block font-mono text-xs text-[#9A9F98]"
                    >
                      Your Name
                    </label>
                    <input
                      id="clientName"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Adaobi Okafor"
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#060708] px-4 py-3 text-sm text-[#F4F5F0] placeholder:text-[#646963] focus:border-[#B8FF3B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="clientEmail"
                      className="mb-1.5 block font-mono text-xs text-[#9A9F98]"
                    >
                      Email Address
                    </label>
                    <input
                      id="clientEmail"
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="you@company.com"
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#060708] px-4 py-3 text-sm text-[#F4F5F0] placeholder:text-[#646963] focus:border-[#B8FF3B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="projectType"
                      className="mb-1.5 block font-mono text-xs text-[#9A9F98]"
                    >
                      Project Scope
                    </label>
                    <select
                      id="projectType"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-[#060708] px-4 py-3 text-sm text-[#F4F5F0] focus:border-[#B8FF3B] focus:outline-none"
                    >
                      <option value="Product & UI/UX Design">Product &amp; UI/UX Design</option>
                      <option value="Design System">Design System</option>
                      <option value="3D Visuals / Spline">3D Visuals / Spline</option>
                      <option value="Full-Time / Contract Role">Full-Time / Contract Role</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="timeline"
                      className="mb-1.5 block font-mono text-xs text-[#9A9F98]"
                    >
                      Target Timeline
                    </label>
                    <select
                      id="timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-[#060708] px-4 py-3 text-sm text-[#F4F5F0] focus:border-[#B8FF3B] focus:outline-none"
                    >
                      <option value="Immediate">Immediate</option>
                      <option value="Within 1 Month">Within 1 Month</option>
                      <option value="1–3 Months">1–3 Months</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="projectBrief"
                    className="mb-1.5 block font-mono text-xs text-[#9A9F98]"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="projectBrief"
                    value={projectBrief}
                    onChange={(e) => setProjectBrief(e.target.value)}
                    placeholder="Tell me about the problem you're solving, your goals, and how I can help..."
                    required
                    rows={5}
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#060708] px-4 py-3 text-sm text-[#F4F5F0] placeholder:text-[#646963] focus:border-[#B8FF3B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#B8FF3B] px-6 py-3.5 text-sm font-semibold text-[#060708] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(184,255,59,0.22)]"
                >
                  Send Project Inquiry
                  <Send className="h-4 w-4" />
                </button>

                {formFeedback && (
                  <div
                    role="status"
                    className="rounded-xl border border-[#B8FF3B]/35 bg-[#B8FF3B]/10 p-4 text-sm text-[#B8FF3B]"
                  >
                    {formFeedback}
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 text-sm text-[#9A9F98] md:px-10">
          <div>&copy; {new Date().getFullYear()} Matthew Yemi. Designed &amp; crafted in Nigeria.</div>
          <div className="font-mono text-xs text-[#646963]">
            Product Design · UI/UX Design · 3D Design
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

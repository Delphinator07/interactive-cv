// src/pages/InteractiveCV.jsx
import React, { useEffect, useMemo, useState, useId } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  MapPin,
  Download,
  Linkedin,
  Github,
  Mail,
  GraduationCap,
  Briefcase,
  Award,
  Search
} from 'lucide-react'
import { Menu, X } from 'lucide-react'

import Badge from '../components/Badge.jsx'
import Card from '../components/Card.jsx'
import Section from '../components/Section.jsx'
import LinkButton from '../components/LinkButton.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import TimelineItem from '../components/TimelineItem.jsx'
import ThemeToggleIconOnly from '../components/ThemeToggleIconOnly.jsx'
import FloatingMail from '../components/FloatingMail.jsx'

import {
  PROFILE,
  SUMMARY,
  EDUCATION,
  CERTIFICATIONS,
  SKILLS,
  LANGUAGES,
  PROGRAMMING,
  KPIS,
  EXPERIENCE,
  PROJECTS,
  PUBLICATIONS,
  AWARDS
} from '../data/content.js'
import { T } from '../i18n/t.js'

export default function InteractiveCV() {
  const navigate = useNavigate()

  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'IT')
  useEffect(() => { localStorage.setItem('lang', lang) }, [lang])

  // Projects
  const [projectQuery, setProjectQuery] = useState('')
  const filteredProjects = useMemo(() => {
    const q = projectQuery.trim().toLowerCase()
    if (!q) return PROJECTS
    return PROJECTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      (typeof p.desc === 'string' ? p.desc : p.desc?.EN)?.toLowerCase().includes(q) ||
      (p.tags?.some(t => t.toLowerCase().includes(q)))
    )
  }, [projectQuery])

  // Publications — GUI identica a Projects (solo search)
  const [pubQuery, setPubQuery] = useState('')
  const filteredPublications = useMemo(() => {
    const q = pubQuery.trim().toLowerCase()
    if (!q) return PUBLICATIONS
    return PUBLICATIONS.filter(p =>
      p.title.toLowerCase().includes(q) ||
      (p.venue || '').toLowerCase().includes(q) ||
      ((typeof p.desc === 'string' ? p.desc : (p.desc?.EN || '')).toLowerCase().includes(q)) ||
      (p.year ? String(p.year).includes(q) : false)
    )
  }, [pubQuery])

  // JSON-LD Person
  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: PROFILE.name,
      jobTitle: PROFILE.role,
      address: { '@type': 'PostalAddress', addressCountry: PROFILE.location },
      url: window.location.origin,
      sameAs: PROFILE.links?.map(l => l.href).filter(Boolean),
      image: PROFILE.avatar,
      description: PROFILE.headline[lang],
    }
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(data)
    document.head.appendChild(script)
    return () => { document.head.removeChild(script) }
  }, [lang])

  const nameId = useId()
  const emailId = useId()
  const msgId = useId()
  const [formState, setFormState] = useState({ submitting: false, sent: false, error: '' })
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    if (menuOpen) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  function handleContactSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const payload = Object.fromEntries(data.entries())
    setFormState({ submitting: true, sent: false, error: '' })
    setTimeout(() => {
      if (payload?.email && payload?.message) {
        setFormState({ submitting: false, sent: true, error: '' })
        e.currentTarget.reset()
      } else {
        setFormState({ submitting: false, sent: false, error: T.alerts.fillAll[lang] })
      }
    }, 500)
  }

  // KPI values
  const yearsExp = (KPIS.find(k => k.label.EN === 'Years Experience')?.value) || '—'
  const projectsCount = (KPIS.find(k => k.label.EN === 'Projects')?.value) || '—'
  const publicationsCount = `${PUBLICATIONS.length}+`

  const emailFromProfile = (
    (PROFILE.links.find(l => l.label === 'Email')?.href || 'mailto:fabiomitilini@gmail.com').replace(/^mailto:/, '')
  )

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[var(--bg-from)] to-[var(--bg-to)] text-[var(--ink)] font-sans antialiased tracking-tightish">
      {/* Skip link */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-slate-900"
      >
        Skip to content
      </a>

      {/* BG DECOR */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(theme(colors.slate.400)/0.15_1px,transparent_1px)] [background-size:22px_22px]"></div>
      <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-64 w-[48rem] -translate-x-1/2 rounded-full blur-3xl [background:radial-gradient(circle_at_center,var(--glow-1),transparent_60%)]"></div>
      <div aria-hidden className="pointer-events-none absolute bottom-[-6rem] left-8 -z-10 h-64 w-96 rounded-full blur-3xl [background:radial-gradient(circle_at_center,var(--glow-2),transparent_60%)]"></div>

      {/* NAV */}
      <style>{`\n        .show-on-portrait{display:none}\n        .hide-on-portrait{display:flex}\n        @media (orientation: portrait) and (max-width: 639px) {\n          .show-on-portrait{display:flex!important}\n          .hide-on-portrait{display:none!important}\n        }\n      `}</style>
      <header role="banner" className="sticky top-0 z-20 backdrop-blur supports-[backdrop-filter]:bg-[var(--nav-bg)] print:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          {/* Portrait-only header: menu on left, then name (no image) */}
          <div className="show-on-portrait hidden items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation"
              className="inline-flex items-center justify-center rounded-md p-2 border"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <div className="text-sm font-semibold">{PROFILE.name}</div>
              <div className="text-xs opacity-70">{PROFILE.role}</div>
            </div>
          </div>

          {/* Default header (desktop & landscape): avatar + name */}
          <div className="hide-on-portrait flex items-center gap-3">
            <img src={PROFILE.avatar} alt="avatar" loading="lazy" className="h-9 w-9 rounded-full border" />
            <div>
              <div className="text-sm font-semibold">{PROFILE.name}</div>
              <div className="text-xs opacity-70">{PROFILE.role}</div>
            </div>
          </div>

          <nav className="hidden gap-3 sm:flex" aria-label="Primary">
            {[
              ['#about', T.sections.about],
              ['#education', T.sections.education],
              ['#experience', T.sections.experience],
              ['#skills', T.sections.skills],
              ['#certifications', T.sections.certifications],
              ['#projects', T.sections.projects],
              ['#publications', T.sections.publications],
              ['#contact', T.sections.contact],
            ].map(([href, dict]) => (
              <a
                key={href}
                href={href}
                className="text-sm hover:underline hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {dict[lang]}
              </a>
            ))}
          </nav>

          {/* mobile portrait menu handled inside left area to avoid duplicates */}

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-2 sm:ml-6">
            {/* IT/EN */}
            <div className="hidden sm:flex items-center gap-1 rounded-xl border px-1 py-1 text-xs">
              <button
                className={`px-2 py-0.5 rounded-lg ${lang==='IT' ? 'bg-black text-white dark:bg-white dark:text-black' : ''}`}
                onClick={() => setLang('IT')}
                aria-pressed={lang==='IT'}
              >IT</button>
              <button
                className={`px-2 py-0.5 rounded-lg ${lang==='EN' ? 'bg-black text-white dark:bg-white dark:text-black' : ''}`}
                onClick={() => setLang('EN')}
                aria-pressed={lang==='EN'}
              >EN</button>
            </div>

            {/* Theme toggle (icon-only) */}
            <ThemeToggleIconOnly />

            {/* CV + icona download */}
            <a
              href="/AlfonsoFabioMitiliniCV.pdf"
              download="AlfonsoFabioMitiliniCV.pdf"
              className="inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium hover:bg-black/5 dark:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              title="Download CV in PDF"
            >
              <Download className="h-4 w-4" aria-hidden />
              <span>{T.btn.CV[lang]}</span>
            </a>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main id="main" role="main" className="mx-auto max-w-6xl space-y-12 px-4 py-10 print:px-0">

        {/* HERO */}
        <section className="grid items-center gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-5">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{PROFILE.headline[lang]}</h1>
            <div className="flex items-center gap-3 text-xs opacity-70">
              <MapPin className="h-4 w-4" aria-hidden/> {PROFILE.location}
            </div>
            <p className="text-sm opacity-90">{SUMMARY[lang]}</p>
            <div className="flex flex-wrap gap-2">
              {SKILLS.slice(0, 6).map(s => <Badge key={s}>{s}</Badge>)}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {PROFILE.links.map(l => (
                <LinkButton
                  key={l.label}
                  href={/^https?:|^mailto:/.test(l.href) ? l.href : `https://${l.href}`}
                  Icon={l.label === 'LinkedIn' ? Linkedin : l.label === 'GitHub' ? Github : l.label === 'Email' ? Mail : undefined}
                >
                  {l.label}
                </LinkButton>
              ))}
            </div>
          </motion.div>

          {/* KPI GRID con Army Officer e Publications */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="grid grid-cols-2 gap-4 [--kpi-from:var(--card-from)] [--kpi-to:var(--card-to)]"
          >
            <Card className="text-center bg-gradient-to-b from-[var(--kpi-from)] to-[var(--kpi-to)] md:p-6">
              <div className="text-2xl font-bold leading-tight">{yearsExp}</div>
              <div className="text-xs opacity-70">{(KPIS.find(k=>k.label.EN==='Years Experience')?.label?.[lang]) || 'Years'}</div>
            </Card>
            <Card className="text-center bg-gradient-to-b from-[var(--kpi-from)] to-[var(--kpi-to)] md:p-6">
              <div className="text-2xl font-bold leading-tight">{projectsCount}</div>
              <div className="text-xs opacity-70">{(KPIS.find(k=>k.label.EN==='Projects')?.label?.[lang]) || 'Projects'}</div>
            </Card>
            <Card className="text-center bg-gradient-to-b from-[var(--kpi-from)] to-[var(--kpi-to)] md:p-6">
              <div className="text-2xl font-bold leading-tight">{publicationsCount}</div>
              <div className="text-xs opacity-70">{T.sections.publications[lang]}</div>
            </Card>
            <Card className="text-center bg-gradient-to-b from-[var(--kpi-from)] to-[var(--kpi-to)] md:p-6">
              <div className="text-xl font-bold leading-tight">Army Officer</div>
              <div className="text-xs opacity-70">Italian Army</div>
            </Card>
          </motion.div>

        {/* DOWNLOAD PDF CV */}
        <section className="flex flex-col items-center justify-center gap-3 py-6 print:hidden">
          <a
            href="/AlfonsoFabioMitiliniCV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border bg-black px-5 py-3 text-sm font-semibold text-white shadow hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:bg-white dark:text-black dark:hover:bg-sky-200 transition"
            style={{minWidth:'220px'}}
          >
            <Download className="h-5 w-5" aria-hidden />
            Scarica il CV in PDF
          </a>
          <span className="text-xs text-slate-500 dark:text-slate-300">Versione stampabile aggiornata</span>
        </section>
        </section>

        {/* ABOUT */}
        <Section id="about" title={T.sections.about[lang]}>
          <Card className="md:p-6">
            <p className="text-sm opacity-90">{SUMMARY[lang]}</p>
          </Card>
        </Section>

        {/* EDUCATION (cliccabile) */}
        <Section id="education" title={T.sections.education[lang]} icon={GraduationCap}>
          <ol className="relative ml-3 border-l pl-6">
            {EDUCATION.map((ed, i) => (
              <TimelineItem
                key={ed.slug || i}
                header={ed.school}
                sub={ed.degree[lang]}
                right={ed.time}
                bullets={ed.points[lang]}
                className="cursor-pointer select-none hover:bg-black/5 dark:hover:bg-white/10 rounded-lg -ml-6 pl-6 pr-3 py-2"
                role="link"
                tabIndex={0}
                onClick={() => ed.slug && navigate(`/education/${ed.slug}`)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ed.slug && navigate(`/education/${ed.slug}`) }}}
              />
            ))}
          </ol>
        </Section>

        {/* EXPERIENCE (cliccabile) */}
        <Section id="experience" title={T.sections.experience[lang]} icon={Briefcase}>
          <ol className="relative ml-3 border-l pl-6">
            {EXPERIENCE.map((e, i) => (
              <TimelineItem
                key={e.slug || i}
                header={e.org}
                sub={e.role[lang]}
                right={e.time}
                bullets={e.points[lang]}
                className="cursor-pointer select-none hover:bg-black/5 dark:hover:bg-white/10 rounded-lg -ml-6 pl-6 pr-3 py-2"
                role="link"
                tabIndex={0}
                onClick={() => e.slug && navigate(`/experience/${e.slug}`)}
                onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); e.slug && navigate(`/experience/${e.slug}`) }}}
              />
            ))}
          </ol>
        </Section>

        {/* SKILLS */}
        <Section id="skills" title={T.sections.skills[lang]}>
          <Card className="md:p-6">
            <div className="flex flex-wrap gap-2">
              {SKILLS.map(s => <Badge key={s}>{s}</Badge>)}
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {PROGRAMMING.map(p => (
                <div key={p.name}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium">{p.name}</span>
                    <span className="opacity-70">{p.level}%</span>
                  </div>
                  <ProgressBar value={p.level} label={`${p.name} proficiency`} />
                </div>
              ))}
            </div>
          </Card>
        </Section>

        {/* CERTIFICATIONS & AWARDS (certificazioni cliccabili) */}
        <Section id="certifications" title={T.sections.certifications[lang]} icon={Award}>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="md:p-6">
              <h3 className="text-sm font-semibold">Certifications</h3>
              <ul className="mt-2 space-y-2 text-sm opacity-90">
                {CERTIFICATIONS.map((c, i) => (
                  <li key={c.slug || i}>
                    <button
                      type="button"
                      onClick={() => c.slug && navigate(`/certifications/${c.slug}`)}
                      className="group inline-flex w-full items-center gap-2 rounded-xl px-1 py-1 text-left hover:bg-black/5 dark:hover:bg-white/10"
                    >
                      <span className="font-medium group-hover:underline">{c.title[lang] || c.title}</span>
                      {c.issuer ? <span className="opacity-70"> — {c.issuer}</span> : null}
                      {c.year ? <span className="opacity-70"> ({c.year})</span> : null}
                    </button>
                  </li>
                ))}
              </ul>
            </Card>

            {AWARDS?.length ? (
              <Card className="md:p-6">
                <h3 className="text-sm font-semibold">Awards</h3>
                <ul className="mt-2 list-disc space-y-1 pl-6 text-sm opacity-90">
                  {AWARDS.map((a, i) => (
                    <li key={i}>
                      <span className="font-medium">{a.title[lang] || a.title}</span>
                      {a.issuer ? <span className="opacity-70"> — {a.issuer}</span> : null}
                      {a.year ? <span className="opacity-70"> ({a.year})</span> : null}
                    </li>
                  ))}
                </ul>
              </Card>
            ) : null}
          </div>
        </Section>

        {/* PROJECTS */}
        <Section id="projects" title={T.sections.projects[lang]}>
          <Card className="print:hidden md:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <label className="inline-flex items-center gap-2 text-xs opacity-80">
                <Search className="h-4 w-4" /> {T.labels.quickSearch[lang]}
              </label>
              <input
                type="search"
                placeholder={T.placeholders.search[lang]}
                className="w-full rounded-xl border bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-400 dark:bg-slate-800/60 sm:max-w-sm"
                value={projectQuery}
                onChange={e => setProjectQuery(e.target.value)}
              />
            </div>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map(p => (
              <motion.div key={p.name} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <Card className="md:p-6">
                  <h3 className="text-base font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm opacity-80">{typeof p.desc === 'string' ? p.desc : p.desc[lang]}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {p.tags?.map(t => <Badge key={t} className="text-[10px]">{t}</Badge>)}
                  </div>
                  <div className="mt-3">
                    <a className="text-sm underline" href={p.link} target="_blank" rel="noreferrer noopener">
                      Learn more
                    </a>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* PUBLICATIONS — GUI IDENTICA A PROJECTS */}
        <Section id="publications" title={T.sections.publications[lang]}>
          <Card className="print:hidden md:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <label className="inline-flex items-center gap-2 text-xs opacity-80">
                <Search className="h-4 w-4" /> {T.labels.quickSearch[lang]}
              </label>
              <input
                type="search"
                placeholder={T.placeholders.search[lang]}
                className="w-full rounded-xl border bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-400 dark:bg-slate-800/60 sm:max-w-sm"
                value={pubQuery}
                onChange={e => setPubQuery(e.target.value)}
              />
            </div>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPublications.map((pub, i) => {
              const desc =
                typeof pub.desc === 'string'
                  ? pub.desc
                  : (pub.desc?.[lang] || pub.desc?.EN || '')
              const tags = [pub.venue, pub.year].filter(Boolean)
              return (
                <motion.div key={`${pub.title}-${i}`} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                  <Card className="md:p-6">
                    <h3 className="text-base font-semibold">{pub.title}</h3>
                    {desc && <p className="mt-1 text-sm opacity-80">{desc}</p>}
                    {tags.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {tags.map(t => <Badge key={t} className="text-[10px]">{t}</Badge>)}
                      </div>
                    )}
                    <div className="mt-3 flex gap-4">
                      {pub.pdf && (
                        <a className="text-sm underline" href={pub.pdf} target="_blank" rel="noreferrer noopener">
                          PDF
                        </a>
                      )}
                      {pub.link && (
                        <a className="text-sm underline" href={pub.link} target="_blank" rel="noreferrer noopener">
                          Learn more
                        </a>
                      )}
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="contact" title={T.sections.contact[lang]}>
          <Card as="form" onSubmit={handleContactSubmit} aria-describedby="formStatus" className="md:p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label htmlFor={nameId} className="text-xs opacity-80">{T.labels.name[lang]}</label>
                <input
                  name="name"
                  id={nameId}
                  required
                  className="mt-1 w-full rounded-xl border bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-400 dark:bg-slate-800/60"
                  placeholder={T.placeholders.name[lang]}
                  autoComplete="name"
                />
              </div>
              <div className="sm:col-span-1">
                <label htmlFor={emailId} className="text-xs opacity-80">{T.labels.email[lang]}</label>
                <input
                  type="email"
                  name="email"
                  id={emailId}
                  required
                  className="mt-1 w-full rounded-xl border bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-400 dark:bg-slate-800/60"
                  placeholder={T.placeholders.email[lang]}
                  autoComplete="email"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={msgId} className="text-xs opacity-80">{T.labels.message[lang]}</label>
                <textarea
                  name="message"
                  id={msgId}
                  rows={4}
                  required
                  className="mt-1 w-full rounded-xl border bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-400 dark:bg-slate-800/60"
                  placeholder={T.placeholders.message[lang]}
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full rounded-xl border bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-90 dark:bg-white dark:text-black disabled:opacity-60"
                  disabled={formState.submitting}
                >
                  {formState.submitting ? T.btn.sending[lang] : T.btn.send[lang]}
                </button>
              </div>
            </div>
            <div id="formStatus" className="mt-2 text-xs" aria-live="polite">
              {formState.sent && <span className="text-green-600 dark:text-green-400">{T.alerts.sent[lang]}</span>}
              {formState.error && <span className="text-red-600 dark:text-red-400">{formState.error}</span>}
            </div>
          </Card>
        </Section>

        {/* FOOTER */}
        <footer role="contentinfo" className="pt-10 text-center text-xs opacity-70">
          © {new Date().getFullYear()} {PROFILE.name} · Interactive CV built with React & Tailwind
        </footer>
      </main>

      {/* Floating email popup */}
      <FloatingMail email={emailFromProfile} menuOpen={menuOpen} />

      {/* Mobile navigation overlay with animation */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 grid grid-rows-[auto_1fr] bg-black/40 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        >
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="col-span-1"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 border-b bg-white/95 p-4 shadow-md dark:bg-slate-950/95 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <img src={PROFILE.avatar} alt="avatar" className="h-8 w-8 rounded-full border" />
                <div>
                  <div className="text-sm font-semibold">{PROFILE.name}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setMenuOpen(false)} aria-label="Close" className="rounded-md p-1 hover:bg-black/5 dark:hover:bg-white/10">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.05 }}
            className="overflow-auto bg-white/95 p-4 dark:bg-slate-950/95"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col gap-3" aria-label="Mobile">
              {[
                ['#about', T.sections.about],
                ['#education', T.sections.education],
                ['#experience', T.sections.experience],
                ['#skills', T.sections.skills],
                ['#certifications', T.sections.certifications],
                ['#projects', T.sections.projects],
                ['#publications', T.sections.publications],
                ['#contact', T.sections.contact],
              ].map(([href, dict]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="text-base font-medium hover:text-sky-600"
                >
                  {dict[lang]}
                </a>
              ))}

              {/* Lang toggle also for mobile */}
              <div className="mt-4 flex items-center gap-2">
                <button
                  onClick={() => { setLang('IT'); setMenuOpen(false) }}
                  aria-pressed={lang === 'IT'}
                  className={`px-3 py-1 rounded-lg border ${lang === 'IT' ? 'bg-black text-white dark:bg-white dark:text-black' : ''}`}
                >IT</button>
                <button
                  onClick={() => { setLang('EN'); setMenuOpen(false) }}
                  aria-pressed={lang === 'EN'}
                  className={`px-3 py-1 rounded-lg border ${lang === 'EN' ? 'bg-black text-white dark:bg-white dark:text-black' : ''}`}
                >EN</button>
              </div>
            </nav>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

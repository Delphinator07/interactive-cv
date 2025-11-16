// src/pages/DetailPage.jsx
import React, { useMemo } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowLeft, Download, MapPin, GraduationCap, Briefcase, Award, ExternalLink } from 'lucide-react'
import ProtectedImage from '../components/ProtectedImage.jsx'
import Card from '../components/Card.jsx'
import Badge from '../components/Badge.jsx'
import Section from '../components/Section.jsx'
import { T } from '../i18n/t.js'

// Importa i dataset
import { PROFILE, EDUCATION, EXPERIENCE, CERTIFICATIONS } from '../data/content.js'

function pickCollection(type) {
  if (type === 'education') return { icon: GraduationCap, title: 'Education', data: EDUCATION }
  if (type === 'experience') return { icon: Briefcase, title: 'Experience', data: EXPERIENCE }
  if (type === 'certifications') return { icon: Award, title: 'Certifications', data: CERTIFICATIONS }
  return { icon: null, title: 'Detail', data: [] }
}

export default function DetailPage({ type }) {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { icon: Icon, title, data } = useMemo(() => pickCollection(type), [type])
  const lang = (localStorage.getItem('lang') || 'IT')

  const item = useMemo(() => data.find(x => x.slug === slug), [data, slug])

  if (!item) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <button onClick={() => navigate(-1)} className="mb-6 inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs hover:bg-black/5 dark:hover:bg-white/10">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <Card>
          <div className="text-sm">Elemento non trovato.</div>
        </Card>
      </div>
    )
  }

  // campi normalizzati
  const titleText =
    item.title?.[lang] || item.title || item.school || item.org || ''
  const subtitle =
    item.degree?.[lang] || item.role?.[lang] || item.issuer || ''
  const period = item.time || item.year || ''
  const details =
    item.details?.[lang] || item.details || ''

  const points = Array.isArray(item.points?.[lang]) ? item.points[lang] : (Array.isArray(item.points) ? item.points : [])

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[var(--bg-from)] to-[var(--bg-to)] text-[var(--ink)] font-sans antialiased tracking-tightish">
      {/* Header compatto */}
      <header className="sticky top-0 z-20 border-b bg-white/70 backdrop-blur dark:bg-slate-950/70">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs hover:bg-black/5 dark:hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
            <div className="flex items-center gap-3">
            <img src={PROFILE.avatar} alt="" loading="lazy" className="h-8 w-8 rounded-full border" />
            <div>
              <div className="text-xs font-semibold">{PROFILE.name}</div>
              <div className="text-[11px] opacity-70">{PROFILE.role}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="mx-auto max-w-5xl px-4 py-8 space-y-8">
        <section className="grid items-start gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <Card className="md:p-6">
            <div className="flex items-start gap-3">
              {Icon ? <Icon className="mt-0.5 h-5 w-5 opacity-70" /> : null}
              <div className="space-y-1">
                <h1 className="text-2xl font-semibold">{titleText}</h1>
                {subtitle && <div className="text-sm opacity-80">{subtitle}</div>}
                <div className="text-xs opacity-60">{period}</div>
              </div>
            </div>

            {details && <p className="mt-4 text-sm opacity-90">{details}</p>}

            {points?.length > 0 && (
              <ul className="mt-4 list-disc pl-6 text-sm opacity-90 space-y-1">
                {points.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            )}

            {item.attachments?.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-3">
                {item.attachments.map((a, i) => {
                  if (a.label === 'CV (PDF)') {
                    return (
                      <a
                        key={i}
                        href="/AlfonsoFabioMitiliniCV.pdf"
                        download="AlfonsoFabioMitiliniCV.pdf"
                        className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
                      >
                        <Download className="h-4 w-4" /> {a.label}
                      </a>
                    )
                  }
                  // preview: true => apri in nuova scheda
                  if (a.preview) {
                    return (
                      <a
                        key={i}
                        href={a.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
                      >
                        <Download className="h-4 w-4" /> {a.label}
                      </a>
                    )
                  }
                  // default: download
                  return (
                    <a
                      key={i}
                      href={a.href}
                      download
                      className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
                    >
                      <Download className="h-4 w-4" /> {a.label}
                    </a>
                  )
                })}
              </div>
            )}
          </Card>

          {/* Media a destra, protetto se serve */}
          {item.image && (
            <ProtectedImage
              src={item.image}
              protectedImage={Boolean(item.protectedImage)}
              imagePassword={item.imagePassword || ''}
              passwordHint={item.passwordHint || ''}
              className="h-64 md:h-full"
            />
          )}
        </section>

        {/* Sezione “Metadati” aggiuntiva opzionale */}
        <Section id="meta" title="Details">
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="md:p-6">
              <div className="text-sm font-semibold mb-2">Location</div>
              <div className="text-sm opacity-80 flex items-center gap-2">
                <MapPin className="h-4 w-4" /> {PROFILE.location}
              </div>
            </Card>

            <Card className="md:p-6">
              <div className="text-sm font-semibold mb-2">Contact</div>
              <div className="text-sm opacity-80">
                <a className="underline inline-flex items-center gap-1" href={PROFILE.links.find(l => l.label === 'LinkedIn')?.href} target="_blank" rel="noreferrer noopener">
                  LinkedIn <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </Card>
          </div>
        </Section>

        {/* Bottom CTA */}
        <div className="flex justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
          >
            Torna alla home
          </Link>
        </div>
      </main>
    </div>
  )
}

import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

// ── Animated stat counter ──────────────────────────────────────────────────
function useCountUp(target: number, duration = 2000, shouldStart = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!shouldStart) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration, shouldStart])

  return count
}

// ── Intersection observer hook ─────────────────────────────────────────────
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect() } },
      { threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

// ── Encode form data for Netlify ───────────────────────────────────────────
function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

// ── Icons (inline SVGs) ────────────────────────────────────────────────────
const IconPhone = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.6a16 16 0 0 0 6 6l.94-.93a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
)

const IconMail = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)

const IconMapPin = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)

const IconHandshake = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m11 17 2 2a1 1 0 1 0 3-3"/>
    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/>
    <path d="m21 3 1 11h-2"/>
    <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/>
    <path d="M3 4h8"/>
  </svg>
)

const IconTrendingUp = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
    <polyline points="16 7 22 7 22 13"/>
  </svg>
)

const IconUsers = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
)

const IconStar = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
)

const IconCheckCircle = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
)

const IconBuilding = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect width="16" height="20" x="4" y="2" rx="2" ry="2"/>
    <path d="M9 22v-4h6v4"/>
    <path d="M8 6h.01"/>
    <path d="M16 6h.01"/>
    <path d="M12 6h.01"/>
    <path d="M12 10h.01"/>
    <path d="M12 14h.01"/>
    <path d="M16 10h.01"/>
    <path d="M16 14h.01"/>
    <path d="M8 10h.01"/>
    <path d="M8 14h.01"/>
  </svg>
)

const IconUser = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="5"/>
    <path d="M20 21a8 8 0 1 0-16 0"/>
  </svg>
)

const IconCamera = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
    <circle cx="12" cy="13" r="3"/>
  </svg>
)

const IconMenu = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="12" y2="12"/>
    <line x1="4" x2="20" y1="6" y2="6"/>
    <line x1="4" x2="20" y1="18" y2="18"/>
  </svg>
)

const IconX = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18"/>
    <path d="m6 6 12 12"/>
  </svg>
)

// ── Stat Card Component ────────────────────────────────────────────────────
function StatCard({ value, suffix, label, delay, shouldStart }: {
  value: number; suffix: string; label: string; delay: number; shouldStart: boolean
}) {
  const count = useCountUp(value, 2000, shouldStart)
  return (
    <div
      className="stat-card bg-white rounded-xl p-8 text-center shadow-md"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="text-5xl font-black mb-2" style={{ color: 'var(--navy)' }}>
        +{count}<span style={{ color: 'var(--gold)' }}>{suffix}</span>
      </div>
      <div className="text-gray-500 font-medium text-sm uppercase tracking-wider mt-2">{label}</div>
    </div>
  )
}

// ── Main Component ─────────────────────────────────────────────────────────
function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formError, setFormError] = useState('')

  const statsRef = useInView(0.3)

  // Scroll listener for navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await fetch('/contact.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...formData }),
      })
      setFormSubmitted(true)
    } catch {
      setFormError('Une erreur est survenue. Veuillez réessayer.')
    }
  }

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'À propos', href: '#about' },
    { label: 'Réalisations', href: '#stats' },
    { label: 'Partenaire', href: '#partner' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>

      {/* ── NAVBAR ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? 'rgba(13,27,42,0.97)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.3)' : 'none',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between" style={{ height: '72px' }}>
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center font-black text-lg"
              style={{ background: 'var(--gold)', color: 'var(--navy)' }}
            >
              HR
            </div>
            <span className="font-bold text-white text-lg tracking-wide hidden sm:block">Hubert Roussel</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} className="nav-link">{link.label}</a>
            ))}
            <a
              href="#contact"
              className="btn-gold px-5 py-2 rounded-lg text-sm"
            >
              Prendre contact
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menu"
          >
            {menuOpen ? <IconX /> : <IconMenu />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="md:hidden"
            style={{ background: 'rgba(13,27,42,0.98)', borderTop: '1px solid rgba(201,168,76,0.2)' }}
          >
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="block px-6 py-4 text-white/80 hover:text-white border-b"
                style={{ borderColor: 'rgba(255,255,255,0.05)' }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section
        className="hero-gradient relative overflow-hidden"
        style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}
      >
        {/* Decorative circles */}
        <div
          className="absolute rounded-full opacity-10"
          style={{
            width: '600px', height: '600px',
            background: 'radial-gradient(circle, var(--gold), transparent)',
            top: '-100px', right: '-150px',
          }}
        />
        <div
          className="absolute rounded-full opacity-5"
          style={{
            width: '400px', height: '400px',
            background: 'radial-gradient(circle, var(--gold), transparent)',
            bottom: '-80px', left: '-100px',
          }}
        />

        <div className="max-w-6xl mx-auto px-6 py-24 w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div className="fade-in-up">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
                style={{
                  background: 'rgba(201,168,76,0.15)',
                  border: '1px solid rgba(201,168,76,0.35)',
                  color: 'var(--gold-light)',
                }}
              >
                <IconStar />
                <span>Expert CRM & Relation Clients</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
                Hubert
                <br />
                <span style={{ color: 'var(--gold)' }}>Roussel</span>
              </h1>

              <p
                className="text-xl font-light mb-6"
                style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}
              >
                Accompagner · Commercialiser · Fidéliser
              </p>

              <p
                className="text-base mb-10"
                style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, maxWidth: '480px' }}
              >
                7 ans d'expérience en CRM et gestion de la relation clients,
                plus de 13 ans en commerce. Partenaire de confiance BGFI-BANK Group
                pour des solutions financières sur mesure.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="btn-gold px-8 py-4 rounded-xl text-base font-bold shadow-lg inline-flex items-center gap-2"
                >
                  <IconPhone />
                  Me contacter
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold"
                  style={{
                    border: '1px solid rgba(201,168,76,0.4)',
                    color: 'rgba(255,255,255,0.85)',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(201,168,76,0.1)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,168,76,0.4)'
                  }}
                >
                  En savoir plus
                </a>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-6 mt-12">
                {[
                  { n: '+13', label: 'ans en commerce' },
                  { n: '7', label: 'ans en CRM' },
                  { n: '+1200', label: 'interactions/mois' },
                ].map(b => (
                  <div key={b.label} className="text-center">
                    <div className="text-2xl font-black" style={{ color: 'var(--gold)' }}>{b.n}</div>
                    <div className="text-xs uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.5)' }}>{b.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Photos column */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-6 items-center lg:items-end">
              {/* Primary photo placeholder */}
              <div
                className="photo-placeholder rounded-2xl w-full sm:w-72 lg:w-80"
                style={{ height: '360px' }}
              >
                <IconUser />
                <div className="text-center px-4">
                  <p className="font-semibold" style={{ color: 'var(--gold-light)' }}>Photo de profil</p>
                  <p className="text-xs mt-1" style={{ color: 'rgba(201,168,76,0.5)' }}>Remplacer par votre photo professionnelle</p>
                </div>
              </div>

              {/* Secondary photo placeholder */}
              <div
                className="photo-placeholder rounded-xl w-48 sm:w-56"
                style={{ height: '180px' }}
              >
                <IconCamera />
                <p className="text-xs px-4 text-center" style={{ color: 'rgba(201,168,76,0.5)' }}>2ème photo / logo</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div
            className="w-8 h-12 rounded-full border-2 flex items-start justify-center pt-2"
            style={{ borderColor: 'rgba(201,168,76,0.4)' }}
          >
            <div
              className="w-1.5 h-3 rounded-full"
              style={{ background: 'var(--gold)', animation: 'scrollDot 1.5s ease-in-out infinite' }}
            />
          </div>
        </div>
      </section>

      {/* Gold divider */}
      <div className="gold-divider" />

      {/* ── SERVICES ── */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: 'var(--gold)' }}>
              Ce que je fais
            </p>
            <h2 className="section-title centered text-4xl font-black" style={{ color: 'var(--navy)' }}>
              Mes Services
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <IconHandshake />,
                title: 'Accompagner',
                color: '#0d1b2a',
                desc: 'Un suivi personnalisé et sur mesure pour chaque client. Je vous guide à chaque étape de votre parcours, avec une approche humaine et professionnelle qui construit des relations durables.',
                points: ['Suivi personnalisé', 'Écoute active', 'Conseil stratégique'],
              },
              {
                icon: <IconTrendingUp />,
                title: 'Commercialiser',
                color: 'var(--gold-dark)',
                desc: 'Des stratégies commerciales éprouvées pour développer votre portefeuille clients. +13 ans d\'expérience au service de la croissance de votre activité et de l\'atteinte de vos objectifs.',
                points: ['Développement commercial', 'Prospection ciblée', 'Croissance du CA'],
              },
              {
                icon: <IconUsers />,
                title: 'Fidéliser',
                color: '#1b2d42',
                desc: 'La fidélisation client est au cœur de ma démarche. Grâce à un CRM optimisé et des interactions de qualité, je transforme vos clients en ambassadeurs de votre marque.',
                points: ['Gestion CRM avancée', 'Programme de fidélité', '+1200 interactions/mois'],
              },
            ].map(svc => (
              <div
                key={svc.title}
                className="service-card bg-white rounded-2xl overflow-hidden shadow-sm border"
                style={{ borderColor: 'rgba(13,27,42,0.08)' }}
              >
                <div
                  className="p-8 pb-6"
                  style={{
                    background: `linear-gradient(135deg, ${svc.color}, rgba(13,27,42,0.85))`,
                  }}
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                    style={{ background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.3)' }}
                  >
                    <span style={{ color: 'var(--gold)' }}>{svc.icon}</span>
                  </div>
                  <h3 className="text-2xl font-black text-white mb-1">{svc.title}</h3>
                  <div style={{ width: '40px', height: '2px', background: 'var(--gold)', marginBottom: '8px' }} />
                </div>
                <div className="p-8 pt-6">
                  <p className="text-gray-600 leading-relaxed mb-6">{svc.desc}</p>
                  <ul className="space-y-2">
                    {svc.points.map(pt => (
                      <li key={pt} className="flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--navy)' }}>
                        <span style={{ color: 'var(--gold)' }}><IconCheckCircle /></span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section
        id="about"
        className="py-24"
        style={{ background: 'linear-gradient(180deg, #f8f9fc 0%, #eef1f5 100%)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: photo placeholder */}
            <div className="flex flex-col gap-6">
              <div
                className="photo-placeholder rounded-2xl w-full"
                style={{ height: '420px' }}
              >
                <IconUser />
                <div className="text-center px-8">
                  <p className="font-semibold" style={{ color: 'var(--gold-light)' }}>Photo professionnelle</p>
                  <p className="text-xs mt-1" style={{ color: 'rgba(201,168,76,0.5)' }}>Insérer une photo en situation / portrait</p>
                </div>
              </div>

              {/* Experience badges */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { n: '7 ans', label: 'CRM & Relation Clients', icon: '🎯' },
                  { n: '+13 ans', label: 'Expérience Commerciale', icon: '📈' },
                ].map(b => (
                  <div
                    key={b.label}
                    className="rounded-xl p-4 text-center"
                    style={{ background: 'var(--navy)', border: '1px solid rgba(201,168,76,0.2)' }}
                  >
                    <div className="text-2xl mb-1">{b.icon}</div>
                    <div className="text-xl font-black" style={{ color: 'var(--gold)' }}>{b.n}</div>
                    <div className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>{b.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: text */}
            <div>
              <p className="text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: 'var(--gold)' }}>
                Qui suis-je
              </p>
              <h2 className="section-title text-4xl font-black mb-6" style={{ color: 'var(--navy)' }}>
                À propos de moi
              </h2>

              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                Fort de <strong style={{ color: 'var(--navy)' }}>7 ans d'expérience en CRM et gestion de la relation clients</strong>,
                et de plus de <strong style={{ color: 'var(--navy)' }}>13 ans dans le domaine commercial</strong>,
                je mets mon expertise au service de votre développement.
              </p>

              <p className="text-gray-600 leading-relaxed mb-8">
                Ma double compétence — maîtrise des outils CRM et solide expérience terrain en vente —
                me permet d'apporter une vision à 360° de la relation client : de la prospection à la
                fidélisation, en passant par la commercialisation de solutions financières adaptées à vos besoins.
              </p>

              {/* Key advantages */}
              <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--navy)' }}>
                Mes avantages clés
              </h3>
              <div className="space-y-3">
                {[
                  { icon: '🤝', title: 'Confiance & Intégrité', desc: 'Une relation de confiance bâtie sur la transparence et le respect des engagements.' },
                  { icon: '🏆', title: 'Expertise reconnue', desc: 'Une expertise en CRM validée par des années de pratique et des résultats mesurables.' },
                  { icon: '🔗', title: 'Fidélisation client', desc: 'Des techniques éprouvées pour transformer chaque interaction en opportunité de fidélisation.' },
                  { icon: '🚀', title: 'Croissance commerciale', desc: 'Un accompagnement orienté résultats pour maximiser votre croissance et votre CA.' },
                ].map(adv => (
                  <div
                    key={adv.title}
                    className="flex gap-4 p-4 rounded-xl"
                    style={{ background: 'white', border: '1px solid rgba(13,27,42,0.07)' }}
                  >
                    <span className="text-2xl flex-shrink-0">{adv.icon}</span>
                    <div>
                      <div className="font-bold text-sm" style={{ color: 'var(--navy)' }}>{adv.title}</div>
                      <div className="text-gray-500 text-sm mt-0.5">{adv.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS / ACHIEVEMENTS ── */}
      <section
        id="stats"
        className="py-24 hero-gradient relative overflow-hidden"
        ref={statsRef.ref}
      >
        {/* Background decoration */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, var(--gold) 0%, transparent 50%), radial-gradient(circle at 80% 50%, var(--gold) 0%, transparent 50%)',
          }}
        />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: 'var(--gold)' }}>
              Mes chiffres
            </p>
            <h2 className="section-title centered text-4xl font-black text-white">
              Réalisations & Performances
            </h2>
            <p className="mt-6 text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Des résultats concrets qui témoignent de mon engagement et de mon efficacité au quotidien.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard value={1200} suffix="" label="Interactions / mois" delay={0} shouldStart={statsRef.inView} />
            <StatCard value={13} suffix=" ans" label="Expérience commerciale" delay={150} shouldStart={statsRef.inView} />
            <StatCard value={7} suffix=" ans" label="Expertise CRM" delay={300} shouldStart={statsRef.inView} />
            <StatCard value={100} suffix="%" label="Engagement client" delay={450} shouldStart={statsRef.inView} />
          </div>

          {/* Details row */}
          <div className="mt-12 grid sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: '📞', label: 'Appels entrants & sortants', desc: 'Gestion quotidienne d\'un volume élevé d\'appels avec un suivi rigoureux.' },
              { icon: '📧', label: 'Correspondance par email', desc: 'Traitement professionnel et réactif des communications écrites.' },
              { icon: '💼', label: 'Solutions financières sur mesure', desc: 'En partenariat avec BGFI-BANK Group pour des offres adaptées.' },
            ].map(item => (
              <div
                key={item.label}
                className="p-6 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(201,168,76,0.2)' }}
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <div className="font-bold text-white mb-2">{item.label}</div>
                <div className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNER ── */}
      <section id="partner" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: 'var(--gold)' }}>
              Partenariat
            </p>
            <h2 className="section-title centered text-4xl font-black" style={{ color: 'var(--navy)' }}>
              Mon Partenaire de Confiance
            </h2>
          </div>

          <div
            className="rounded-3xl overflow-hidden shadow-xl max-w-4xl mx-auto"
            style={{ background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)' }}
          >
            <div className="grid md:grid-cols-2 gap-0">
              {/* Logo area */}
              <div
                className="flex flex-col items-center justify-center p-12 gap-6"
                style={{ borderRight: '1px solid rgba(201,168,76,0.15)' }}
              >
                <div
                  className="w-28 h-28 rounded-2xl flex items-center justify-center"
                  style={{ background: 'rgba(201,168,76,0.1)', border: '2px solid rgba(201,168,76,0.3)' }}
                >
                  <span style={{ color: 'var(--gold)' }}><IconBuilding /></span>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-white">BGFI-BANK</div>
                  <div className="text-sm mt-1" style={{ color: 'var(--gold)' }}>Group</div>
                </div>
              </div>

              {/* Text */}
              <div className="p-12">
                <h3 className="text-2xl font-black text-white mb-4">
                  BGFI-BANK Group
                </h3>
                <div style={{ width: '50px', height: '2px', background: 'var(--gold)', marginBottom: '16px' }} />
                <p className="leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  En partenariat avec BGFI-BANK Group, je vous propose des
                  <strong style={{ color: 'var(--gold-light)' }}> solutions financières sur mesure </strong>
                  adaptées à vos besoins personnels et professionnels.
                </p>
                <ul className="space-y-3">
                  {[
                    'Solutions de financement adaptées',
                    'Produits d\'épargne et de placement',
                    'Services bancaires professionnels',
                    'Accompagnement financier personnalisé',
                  ].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
                      <span style={{ color: 'var(--gold)' }}><IconCheckCircle /></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        className="py-24"
        style={{ background: 'var(--navy)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: 'var(--gold)' }}>
              Discutons ensemble
            </p>
            <h2 className="section-title centered text-4xl font-black text-white">
              Prendre Contact
            </h2>
            <p className="mt-6 text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Disponible pour répondre à vos questions et vous accompagner dans vos projets.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-8">
              <h3 className="text-xl font-bold text-white mb-6">Coordonnées</h3>

              {[
                {
                  icon: <IconPhone />,
                  label: 'Téléphone',
                  value: '+261 34 04 541 14',
                  href: 'tel:+261340454114',
                },
                {
                  icon: <IconMail />,
                  label: 'Email',
                  value: 'hubertroussel46@gmail.com',
                  href: 'mailto:hubertroussel46@gmail.com',
                },
                {
                  icon: <IconMapPin />,
                  label: 'Adresse',
                  value: 'Rue Dr Joseph RASSETA\nAntananarivo 101',
                  href: null,
                },
              ].map(item => (
                <div key={item.label} className="flex gap-4 items-start">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(201,168,76,0.12)', color: 'var(--gold)' }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider mb-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-semibold text-white hover:text-yellow-300 transition-colors whitespace-pre-line"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-semibold text-white whitespace-pre-line">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Availability */}
              <div
                className="rounded-xl p-5 mt-8"
                style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-400" style={{ boxShadow: '0 0 8px #4ade80' }} />
                  <span className="text-green-400 text-sm font-semibold">Disponible</span>
                </div>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
                  Je réponds généralement dans les 24h. N'hésitez pas à me laisser un message.
                </p>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-3">
              {formSubmitted ? (
                <div
                  className="rounded-2xl p-12 text-center"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(201,168,76,0.2)' }}
                >
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-2xl font-bold text-white mb-3">Message envoyé !</h3>
                  <p style={{ color: 'rgba(255,255,255,0.6)' }}>
                    Merci pour votre message. Je vous répondrai dans les meilleurs délais.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleFormSubmit}
                  className="rounded-2xl p-8 space-y-5"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleFormChange}
                        placeholder="Votre nom"
                        className="form-input w-full px-4 py-3 rounded-xl text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleFormChange}
                        placeholder="votre@email.com"
                        className="form-input w-full px-4 py-3 rounded-xl text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleFormChange}
                        placeholder="+261 ..."
                        className="form-input w-full px-4 py-3 rounded-xl text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                        Sujet
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleFormChange}
                        className="form-input w-full px-4 py-3 rounded-xl text-sm"
                        style={{ cursor: 'pointer' }}
                      >
                        <option value="" style={{ background: 'var(--navy)' }}>Choisir...</option>
                        <option value="CRM" style={{ background: 'var(--navy)' }}>Gestion CRM</option>
                        <option value="Commerce" style={{ background: 'var(--navy)' }}>Solution commerciale</option>
                        <option value="Finance" style={{ background: 'var(--navy)' }}>Solution financière BGFI</option>
                        <option value="Autre" style={{ background: 'var(--navy)' }}>Autre demande</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleFormChange}
                      rows={5}
                      placeholder="Décrivez votre demande..."
                      className="form-input w-full px-4 py-3 rounded-xl text-sm resize-none"
                    />
                  </div>

                  {formError && (
                    <p className="text-red-400 text-sm">{formError}</p>
                  )}

                  <button
                    type="submit"
                    className="btn-gold w-full py-4 rounded-xl font-bold text-base tracking-wide"
                  >
                    Envoyer le message →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="py-8 text-center text-sm"
        style={{ background: 'var(--navy-mid)', borderTop: '1px solid rgba(201,168,76,0.1)' }}
      >
        <p style={{ color: 'rgba(255,255,255,0.35)' }}>
          © {new Date().getFullYear()} Hubert Roussel · CRM & Relation Clients · Antananarivo, Madagascar
        </p>
        <p className="mt-1" style={{ color: 'rgba(201,168,76,0.4)', fontSize: '0.75rem' }}>
          Partenaire BGFI-BANK Group
        </p>
      </footer>

    </div>
  )
}

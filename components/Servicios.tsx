import RevealWrapper from './RevealWrapper'
import { SERVICES } from '@/lib/data'

function ServiceIcon({ icon }: { icon: string }) {
  const size = 28
  switch (icon) {
    case 'door':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="3" width="18" height="23" rx="1.5"/>
          <circle cx="19" cy="14.5" r="1"/>
          <line x1="5" y1="26" x2="23" y2="26"/>
        </svg>
      )
    case 'fence':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <rect x="3" y="6" width="22" height="16" rx="1"/>
          <line x1="8" y1="6" x2="8" y2="22"/>
          <line x1="14" y1="6" x2="14" y2="22"/>
          <line x1="20" y1="6" x2="20" y2="22"/>
        </svg>
      )
    case 'railing':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <line x1="3" y1="8" x2="25" y2="8"/>
          <line x1="3" y1="14" x2="25" y2="14"/>
          <line x1="7" y1="8" x2="7" y2="22"/>
          <line x1="14" y1="8" x2="14" y2="22"/>
          <line x1="21" y1="8" x2="21" y2="22"/>
        </svg>
      )
    case 'pergola':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <line x1="3" y1="7" x2="25" y2="7"/>
          <line x1="6" y1="7" x2="6" y2="25"/>
          <line x1="22" y1="7" x2="22" y2="25"/>
          <line x1="8" y1="7" x2="8" y2="15"/>
          <line x1="12" y1="7" x2="12" y2="15"/>
          <line x1="16" y1="7" x2="16" y2="15"/>
          <line x1="20" y1="7" x2="20" y2="15"/>
        </svg>
      )
    case 'stairs':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 24 L4 18 L10 18 L10 13 L16 13 L16 8 L22 8 L22 24 Z"/>
        </svg>
      )
    case 'furniture':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <rect x="3" y="10" width="22" height="4" rx="1"/>
          <line x1="7" y1="14" x2="7" y2="23"/>
          <line x1="21" y1="14" x2="21" y2="23"/>
          <line x1="11" y1="14" x2="11" y2="23"/>
          <line x1="17" y1="14" x2="17" y2="23"/>
        </svg>
      )
    case 'structure':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 4 L24 14 L14 24 L4 14 Z"/>
          <line x1="14" y1="4" x2="14" y2="24"/>
          <line x1="4" y1="14" x2="24" y2="14"/>
        </svg>
      )
    default:
      return null
  }
}

export default function Servicios() {
  return (
    <section id="servicios" className="py-20 md:py-24" style={{ background: 'var(--surface)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <RevealWrapper className="mb-12">
          <div className="reveal-line flex items-center gap-3 mb-4">
            <span className="line-bar block w-9 h-0.5" style={{ background: 'var(--accent)', transformOrigin: 'left', transform: 'scaleX(0)' }} />
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
              Servicios
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: 'var(--text)' }}>
            ¿Qué fabricamos?
          </h2>
          <p className="mt-3 text-lg max-w-xl" style={{ color: 'var(--muted)' }}>
            Todo en metal, todo a medida, todo con diseño previo en 3D.
          </p>
        </RevealWrapper>

        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          }}
        >
          {SERVICES.map((service) => (
            <RevealWrapper key={service.id}>
              <a
                href={service.wa}
                target="_blank"
                rel="noopener noreferrer"
                className="svc-card flex flex-col gap-3 p-5 rounded-2xl transition-all duration-200 block h-full"
                style={{
                  background: 'var(--card)',
                  color: 'var(--text)',
                }}
              >
                <span style={{ color: 'var(--accent)' }}>
                  <ServiceIcon icon={service.icon} />
                </span>
                <span className="font-semibold text-base">{service.title}</span>
                <span className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{service.desc}</span>
              </a>
            </RevealWrapper>
          ))}

          {/* 8th card: CTA */}
          <RevealWrapper>
            <a
              href="https://wa.me/34664156239"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-center items-center gap-2 p-5 rounded-2xl text-center transition-opacity hover:opacity-90 h-full min-h-[140px]"
              style={{ background: 'var(--accent)', color: '#fff' }}
            >
              <span className="text-2xl font-bold">¿Otra idea?</span>
              <span className="text-sm opacity-90">Cuéntanos tu proyecto</span>
            </a>
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}

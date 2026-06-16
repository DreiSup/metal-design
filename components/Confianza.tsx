import RevealWrapper from './RevealWrapper'

const CARDS = [
  {
    heading: 'Render 3D',
    headingColor: undefined,
    subtitle: 'gratis con cada proyecto',
    desc: 'Verás el resultado antes de que fabriquemos nada.',
  },
  {
    heading: '100% a medida',
    headingColor: undefined,
    subtitle: 'sin catálogos, sin tallas',
    desc: 'Cada pieza se diseña y fabrica para tu espacio concreto.',
  },
  {
    heading: 'Valencia',
    headingColor: 'var(--accent)',
    subtitle: 'Benimodo y toda la provincia',
    desc: 'Trabajamos en la Comunitat Valenciana con instalación incluida.',
  },
]

export default function Confianza() {
  return (
    <section className="py-20 md:py-24" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <RevealWrapper className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: 'var(--text)' }}>
            Por qué Metal & Design
          </h2>
          <p className="mt-3 text-lg" style={{ color: 'var(--muted)' }}>
            Tres razones para elegirnos.
          </p>
        </RevealWrapper>

        <div
          className="grid gap-5"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}
        >
          {CARDS.map((card, i) => (
            <RevealWrapper key={i}>
              <div
                className="p-6 rounded-2xl border h-full"
                style={{ background: 'var(--card)', borderColor: 'var(--line)' }}
              >
                <p
                  className="text-3xl font-bold mb-1"
                  style={{ color: card.headingColor || 'var(--text)' }}
                >
                  {card.heading}
                </p>
                <p className="text-sm font-medium mb-2" style={{ color: 'var(--muted)' }}>
                  {card.subtitle}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted2)' }}>
                  {card.desc}
                </p>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}

import RevealWrapper from './RevealWrapper'
import RenderReal from './RenderReal'
import { WA_GENERIC } from '@/lib/data'

const STEPS = [
  {
    num: '01',
    title: 'Nos cuentas tu idea',
    desc: 'Por WhatsApp o teléfono. Sin formularios, sin esperas. Te escuchamos y tomamos nota de todo.',
    highlight: false,
  },
  {
    num: '02',
    title: 'Diseño 3D gratis',
    desc: 'Creamos un render fotorrealista para que veas exactamente cómo quedará antes de fabricar nada.',
    highlight: true,
    badge: 'NUESTRO PLUS',
  },
  {
    num: '03',
    title: 'Fabricamos en taller',
    desc: 'Nuestro equipo trabaja el metal con precisión. Controlamos cada detalle del proceso.',
    highlight: false,
  },
  {
    num: '04',
    title: 'Instalamos y listo',
    desc: 'Llegamos, montamos y comprobamos que todo encaja perfectamente. Tú no mueves un dedo.',
    highlight: true,
    badge: 'EL RESULTADO',
  },
]

export default function Proceso() {
  return (
    <section id="proceso" className="py-20 md:py-24" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <RevealWrapper className="mb-12">
          <div className="reveal-line flex items-center gap-3 mb-4">
            <span className="line-bar block w-9 h-0.5" style={{ background: 'var(--accent)', transformOrigin: 'left', transform: 'scaleX(0)' }} />
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
              Proceso
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: 'var(--text)' }}>
            Así trabajamos
          </h2>
          <p className="mt-3 text-lg max-w-xl" style={{ color: 'var(--muted)' }}>
            Cuatro pasos desde tu idea hasta la instalación.
          </p>
        </RevealWrapper>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {STEPS.map((step) => (
            <RevealWrapper key={step.num} className="relative">
              <div
                className="p-5 rounded-2xl border h-full"
                style={{
                  background: 'var(--card)',
                  borderColor: step.highlight ? 'var(--accent)' : 'var(--line)',
                  borderWidth: step.highlight ? '1.5px' : '1px',
                }}
              >
                {step.badge && (
                  <span
                    className="absolute top-4 right-4 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider"
                    style={{ background: 'var(--accent)', color: '#fff' }}
                  >
                    {step.badge}
                  </span>
                )}
                <span className="text-3xl font-bold mb-3 block" style={{ color: 'var(--line2)' }}>{step.num}</span>
                <h3 className="font-semibold text-base mb-2" style={{ color: 'var(--text)' }}>{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{step.desc}</p>
              </div>
            </RevealWrapper>
          ))}
        </div>

        {/* Dark reinforcement block */}
        <RevealWrapper>
          <div className="rounded-2xl p-6 sm:p-8" style={{ background: '#2B2D2F' }}>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--accent)' }}>
                  Del render al resultado real
                </p>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Ves el resultado antes de fabricar
                </h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: '#ADB0B2' }}>
                  Con nuestro render 3D sabes exactamente qué vas a recibir. Sin sorpresas, sin cambios de última hora.
                </p>
                <a
                  href={WA_GENERIC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-white text-sm transition-opacity hover:opacity-90"
                  style={{ background: 'var(--accent)' }}
                >
                  Quiero mi render gratis
                </a>
              </div>
              <div>
                <RenderReal aspectRatio="16/11" />
              </div>
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  )
}

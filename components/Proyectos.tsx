import RevealWrapper from './RevealWrapper'
import RenderReal from './RenderReal'
import { PROJECTS, WA_GENERIC } from '@/lib/data'

export default function Proyectos() {
  return (
    <section id="proyectos" className="py-20 md:py-24" style={{ background: 'var(--surface)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <RevealWrapper className="mb-12">
          <div className="reveal-line flex items-center gap-3 mb-4">
            <span className="line-bar block w-9 h-0.5" style={{ background: 'var(--accent)', transformOrigin: 'left', transform: 'scaleX(0)' }} />
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
              Proyectos
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: 'var(--text)' }}>
            Trabajos recientes
          </h2>
          <p className="mt-3 text-lg max-w-xl" style={{ color: 'var(--muted)' }}>
            Cada proyecto, su diseño 3D y el resultado final.
          </p>
        </RevealWrapper>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <RevealWrapper key={project.slug}>
              <div
                className="rounded-2xl border overflow-hidden"
                style={{ background: 'var(--card)', borderColor: 'var(--line)' }}
              >
                <div className="p-4">
                  <span className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--accent)' }}>
                    {project.type}
                  </span>
                  <h3 className="font-semibold text-base mt-1 mb-4" style={{ color: 'var(--text)' }}>
                    {project.title}
                  </h3>
                  <RenderReal aspectRatio="4/3" />
                  <div className="mt-4">
                    <a
                      href={WA_GENERIC}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-70"
                      style={{ color: 'var(--accent)' }}
                    >
                      Quiero algo similar →
                    </a>
                  </div>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}

import Image from 'next/image'
import { TEL_HREF, TEL_DISPLAY, WA_GENERIC } from '@/lib/data'

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#212325' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <Image src="/assets/icon.png" alt="Metal & Design" width={30} height={30} className="object-contain" />
              <span className="font-bold text-sm tracking-widest uppercase text-white">
                METAL <span style={{ color: 'var(--accent)' }}>&</span> DESIGN
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: '#8C8F92' }}>
              Carpintería metálica a medida en Valencia. Diseño 3D previo, fabricación en taller e instalación incluida.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#8C8F92' }}>
              Navegación
            </p>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: '#ADB0B2' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#8C8F92' }}>
              Contacto
            </p>
            <ul className="space-y-2">
              <li>
                <a href={WA_GENERIC} target="_blank" rel="noopener noreferrer" className="text-sm transition-colors hover:text-white" style={{ color: '#ADB0B2' }}>
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={TEL_HREF} className="text-sm transition-colors hover:text-white" style={{ color: '#ADB0B2' }}>
                  {TEL_DISPLAY}
                </a>
              </li>
              <li>
                <span className="text-sm" style={{ color: '#8C8F92' }}>Benimodo · Valencia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t pt-6 flex flex-col sm:flex-row justify-between gap-2" style={{ borderColor: '#313438' }}>
          <p className="text-xs" style={{ color: '#8C8F92' }}>
            © {new Date().getFullYear()} Metal & Design. Todos los derechos reservados.
          </p>
          <p className="text-xs" style={{ color: '#8C8F92' }}>
            Benimodo · Valencia
          </p>
        </div>
      </div>
    </footer>
  )
}

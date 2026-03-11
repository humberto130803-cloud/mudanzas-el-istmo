import { FiInstagram, FiMapPin, FiPhone } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#0A0A0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00E5FF] to-[#7B2FFF] flex items-center justify-center">
                <span className="text-black font-bold text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>EI</span>
              </div>
              <span className="font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Mudanzas El Istmo
              </span>
            </div>
            <p className="text-[#8A8AA0] text-sm leading-relaxed max-w-xs">
              Servicio profesional de mudanzas y acarreos en Panamá. Puntuales, organizados y confiables.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Servicios
            </h4>
            <ul className="space-y-2 text-sm text-[#8A8AA0]">
              <li><a href="#services" className="hover:text-[#00E5FF] transition-colors">Mudanzas Residenciales</a></li>
              <li><a href="#services" className="hover:text-[#00E5FF] transition-colors">Mudanzas Comerciales</a></li>
              <li><a href="#services" className="hover:text-[#00E5FF] transition-colors">Acarreos y Carga</a></li>
              <li><a href="#services" className="hover:text-[#00E5FF] transition-colors">Desarmado y Armado</a></li>
              <li><a href="#services" className="hover:text-[#00E5FF] transition-colors">Embalaje Profesional</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Contacto
            </h4>
            <div className="space-y-3 text-sm text-[#8A8AA0]">
              <div className="flex items-start gap-2">
                <FiMapPin className="w-4 h-4 text-[#00E5FF] flex-shrink-0 mt-0.5" />
                <span>{siteConfig.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiPhone className="w-4 h-4 text-[#00E5FF]" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-[#00E5FF] transition-colors">
                  {siteConfig.whatsappRaw}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <FiInstagram className="w-4 h-4 text-[#00E5FF]" />
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00E5FF] transition-colors"
                >
                  {siteConfig.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8A8AA0]">
          <span>© {new Date().getFullYear()} Mudanzas El Istmo. Todos los derechos reservados.</span>
          <a
            href="https://axiomsais.org"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00E5FF] transition-colors"
          >
            Desarrollado por Axiom Software & AI Solutions
          </a>
        </div>
      </div>
    </footer>
  )
}

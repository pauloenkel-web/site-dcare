
import { Link } from 'react-router-dom';

export default function RedeHero() {
  return (
    <section className="relative pt-20 pb-20 md:pb-28 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-top"
        style={{
          backgroundImage:
            'url(https://readdy.ai/api/search-image?query=modern%20medical%20clinic%20interior%20with%20professional%20healthcare%20staff%20in%20white%20coats%20standing%20in%20bright%20corridor%20with%20clean%20minimalist%20design%20warm%20lighting%20and%20soft%20beige%20tones%20conveying%20trust%20and%20excellence%20in%20occupational%20health%20services&width=1440&height=600&seq=rede-hero-01&orientation=landscape)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#3a2a1a]/92 via-[#4a3920]/82 to-[#3a2a1a]/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 md:pt-28">
        <Link
          to="/"
          className="inline-flex items-center text-primary-300 hover:text-primary-200 mb-6 transition-colors cursor-pointer"
        >
          <i className="ri-arrow-left-line mr-2" />
          Voltar para Home
        </Link>

        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 bg-primary-500/20 border border-primary-400/40 text-primary-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
            <i className="ri-map-pin-2-line" />
            Cobertura Nacional
          </span>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-5 leading-tight">
            Rede Credenciada
          </h1>
          <p className="text-xl md:text-2xl text-primary-300 font-semibold mb-5">
            Clínicas e laboratórios parceiros em todo o Brasil
          </p>
          <p className="text-base md:text-lg text-white/85 leading-relaxed mb-8 max-w-2xl">
            A DCARE conta com uma rede de{' '}
            <strong className="text-white">22 unidades credenciadas</strong> distribuídas em 4
            estados — garantindo atendimento de qualidade para seus colaboradores onde quer que
            estejam.
          </p>

          <div className="flex flex-wrap gap-6">
            {[
              { icon: 'ri-hospital-line', label: '20 Clínicas', color: 'text-secondary-400' },
              { icon: 'ri-flask-line', label: '2 Laboratórios', color: 'text-amber-400' },
              { icon: 'ri-map-2-line', label: '4 Estados', color: 'text-primary-300' },
              { icon: 'ri-building-2-line', label: '12 Cidades', color: 'text-white/70' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-2">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className={`${stat.icon} text-xl ${stat.color}`} />
                </div>
                <span className="text-white font-semibold text-sm">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

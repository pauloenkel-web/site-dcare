
import { useRef, useEffect, useState } from 'react';

const items = [
  {
    icon: 'ri-shield-check-line',
    title: 'Programas de SST',
    subtitle: 'PGR, PCMSO e LTCAT',
    description:
      'Elaboramos e gerenciamos os principais programas obrigatórios de Saúde e Segurança do Trabalho, garantindo que sua empresa esteja sempre em conformidade com a legislação vigente.',
    color: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    borderColor: 'border-emerald-200',
  },
  {
    icon: 'ri-file-text-line',
    title: 'Atestados de Saúde Ocupacional',
    subtitle: 'ASOs',
    description:
      'Emissão de ASOs para admissão, demissão, retorno ao trabalho e exames periódicos, com agilidade e total conformidade com as normas do MTE.',
    color: 'bg-teal-50',
    iconColor: 'text-teal-600',
    borderColor: 'border-teal-200',
  },
  {
    icon: 'ri-graduation-cap-line',
    title: 'Treinamentos das NRs',
    subtitle: 'Normas Regulamentadoras',
    description:
      'Capacitações obrigatórias para os colaboradores conforme as Normas Regulamentadoras aplicáveis à sua atividade, presenciais ou online, com emissão de certificados.',
    color: 'bg-cyan-50',
    iconColor: 'text-cyan-600',
    borderColor: 'border-cyan-200',
  },
  {
    icon: 'ri-mental-health-line',
    title: 'Adequação à NR-1',
    subtitle: 'DRPS, Avaliações Psicossociais e Saúde Mental',
    description:
      'Implementamos o Diagnóstico de Riscos Psicossociais (DRPS), avaliações psicossociais e programas contínuos de saúde mental, atendendo às exigências da nova NR-1.',
    color: 'bg-green-50',
    iconColor: 'text-green-600',
    borderColor: 'border-green-200',
  },
];

const highlights = [
  { icon: 'ri-calendar-check-line', label: 'Assessoria mensal contínua' },
  { icon: 'ri-file-list-3-line', label: 'Gestão contratual completa' },
  { icon: 'ri-send-plane-line', label: 'Envios ao eSocial' },
  { icon: 'ri-scales-3-line', label: 'Conformidade legal garantida' },
  { icon: 'ri-shield-user-line', label: 'Proteção contra riscos trabalhistas' },
  { icon: 'ri-smartphone-line', label: '100% digital' },
];

function AnimatedCard({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Guard against browsers without IntersectionObserver support
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: 'opacity 0.55s ease, transform 0.55s ease',
      }}
    >
      {children}
    </div>
  );
}

export default function ServicesOverview() {
  return (
    <section className="py-20 bg-white" id="visao-geral">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-3">
            O que fazemos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            Saúde e Segurança do Trabalho <br className="hidden md:block" />
            <span className="text-emerald-600">de ponta a ponta</span>
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Cuidamos de tudo que sua empresa precisa para estar em conformidade, proteger seus
            colaboradores e evitar riscos jurídico-trabalhistas.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {items.map((item, i) => (
            <AnimatedCard key={item.title} delay={i * 100}>
              <div
                className={`rounded-xl border ${item.borderColor} ${item.color} p-6 h-full flex flex-col gap-3 hover:shadow-md transition-shadow`}
              >
                <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-white shadow-sm">
                  <i className={`${item.icon} ${item.iconColor} text-2xl`}></i>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-0.5">
                    {item.subtitle}
                  </p>
                  <h3 className="text-base font-bold text-gray-800 leading-snug">{item.title}</h3>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed flex-1">{item.description}</p>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Bottom Banner */}
        <AnimatedCard delay={400}>
          <div className="rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-600 p-8 md:p-10 text-white">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold mb-2">
                  Assessoria mensal com gestão contratual e eSocial
                </h3>
                <p className="text-white/85 text-sm md:text-base leading-relaxed">
                  Trabalhamos com assessoria mensal e gerenciamento contratual completo, incluindo
                  todos os envios ao <strong className="text-white">eSocial</strong>. Sua empresa fica
                  protegida contra riscos jurídico-trabalhistas e administrativos, de forma{' '}
                  <strong className="text-white">100% digital</strong>.
                </p>
              </div>
              <div className="shrink-0">
                <a
                  href="https://wa.me/5511972553856"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-emerald-700 font-semibold px-7 py-3.5 rounded-lg hover:bg-emerald-50 transition-colors whitespace-nowrap cursor-pointer text-sm shadow"
                >
                  <i className="ri-whatsapp-line text-lg"></i>
                  Fale com um especialista
                </a>
              </div>
            </div>

            {/* Highlights */}
            <div className="mt-7 pt-6 border-t border-white/20 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {highlights.map((h) => (
                <div key={h.label} className="flex flex-col items-center gap-1.5 text-center">
                  <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white/15">
                    <i className={`${h.icon} text-white text-base`}></i>
                  </div>
                  <span className="text-white/85 text-xs leading-tight">{h.label}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedCard>
      </div>
    </section>
  );
}


const clinics = [
  { name: 'Stella Fernandes', type: 'Clínica', locations: 'Natal e Pau dos Ferros – RN', icon: 'ri-hospital-line' },
  { name: 'Multiclinica Diagnose', type: 'Clínica', locations: 'Natal – RN', icon: 'ri-hospital-line' },
  { name: 'Clínica Ceará-Mirim', type: 'Clínica', locations: 'Ceará-Mirim – RN', icon: 'ri-hospital-line' },
  { name: 'Global Med', type: 'Clínica', locations: 'Natal – RN', icon: 'ri-hospital-line' },
  { name: 'Natal Saúde', type: 'Clínica', locations: 'Natal – RN', icon: 'ri-hospital-line' },
  { name: 'S Imagens', type: 'Diagnóstico por Imagem', locations: 'Natal – RN', icon: 'ri-scan-line' },
  { name: 'Dore Medicina', type: 'Clínica', locations: 'João Pessoa – PB', icon: 'ri-hospital-line' },
  { name: 'Ortoclín Saúde e Trabalho', type: 'Clínica', locations: 'Esperança – PB', icon: 'ri-hospital-line' },
  { name: 'Smaranhão', type: 'Clínica', locations: 'Recife – PE', icon: 'ri-hospital-line' },
  { name: 'Aptmed', type: 'Clínica', locations: 'Recife – PE', icon: 'ri-hospital-line' },
  { name: 'M&C Médicos Associados', type: 'Clínica', locations: 'Barueri – SP', icon: 'ri-hospital-line' },
  { name: 'Alphacor Saúde e Segurança Ocupacional', type: 'Clínica', locations: 'Barueri – SP', icon: 'ri-hospital-line' },
  { name: 'CMTP', type: 'Clínica', locations: 'Sorocaba – SP', icon: 'ri-hospital-line' },
  { name: 'Megatrab', type: 'Clínica', locations: 'Sorocaba – SP', icon: 'ri-hospital-line' },
  { name: 'Kouros Medicina Diagnóstica', type: 'Clínica', locations: 'São Paulo – SP', icon: 'ri-hospital-line' },
  { name: 'ELM Saúde e Segurança do Trabalho', type: 'Clínica', locations: 'Vila Maracanã – São Paulo/SP', icon: 'ri-hospital-line' },
  { name: 'Audmed', type: 'Clínica', locations: 'Indaiatuba – SP', icon: 'ri-volume-up-line' },
  { name: 'Sebramet', type: 'Clínica', locations: 'Mairiporã – SP', icon: 'ri-hospital-line' },
  { name: 'WS Saúde Ocupacional', type: 'Clínica', locations: 'Atibaia – SP', icon: 'ri-hospital-line' },
  { name: 'Super Seg', type: 'Clínica', locations: 'Campinas – SP', icon: 'ri-hospital-line' },
  { name: 'Unilab Medicina Diagnóstica', type: 'Laboratório', locations: 'Atibaia – SP', icon: 'ri-test-tube-line' },
  { name: 'Laboratório Multianálises', type: 'Laboratório', locations: 'Natal – RN', icon: 'ri-test-tube-line' },
];

const benefits = [
  {
    icon: 'ri-map-pin-line',
    title: 'Rede Nacional',
    description: 'Clínicas e laboratórios credenciados em diversas cidades do Brasil',
  },
  {
    icon: 'ri-time-line',
    title: 'Agendamento Rápido',
    description: 'Marcação de exames e consultas com agilidade e sem burocracia',
  },
  {
    icon: 'ri-money-dollar-circle-line',
    title: 'Condições Especiais',
    description: 'Valores diferenciados para empresas parceiras da DCARE',
  },
  {
    icon: 'ri-file-list-3-line',
    title: 'Laudos Integrados',
    description: 'Resultados enviados diretamente para nossa equipe técnica',
  },
];

const stateGroups = [
  { state: 'Rio Grande do Norte – RN', abbr: 'RN' },
  { state: 'Paraíba – PB', abbr: 'PB' },
  { state: 'Pernambuco – PE', abbr: 'PE' },
  { state: 'São Paulo – SP', abbr: 'SP' },
];

export default function Partners() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
            Rede Credenciada
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Clínicas e Laboratórios Credenciados
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Contamos com uma ampla rede de parceiros credenciados em todo o Brasil para oferecer o melhor atendimento em saúde ocupacional para sua empresa.
          </p>
        </div>

        {/* Grupos por estado */}
        {stateGroups.map((group) => {
          const items = clinics.filter((c) => c.locations.includes(`– ${group.abbr}`));
          if (items.length === 0) return null;
          return (
            <div key={group.abbr} className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 flex items-center justify-center bg-primary-100 rounded-full">
                  <i className="ri-map-pin-2-line text-primary-600 text-base"></i>
                </div>
                <h3 className="text-lg font-bold text-gray-800">{group.state}</h3>
                <div className="flex-1 h-px bg-gray-200"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((item, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-secondary-700 to-secondary-800 rounded-xl p-5 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 flex items-center justify-center bg-secondary-500/30 rounded-xl shrink-0">
                        <i className={`${item.icon} text-xl text-secondary-200`}></i>
                      </div>
                      <div>
                        <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-1 ${item.type === 'Laboratório' ? 'bg-amber-500/20 text-amber-300' : 'bg-primary-500/20 text-primary-300'}`}>
                          {item.type}
                        </span>
                        <h4 className="text-base font-bold text-white leading-tight">{item.name}</h4>
                        <p className="text-xs text-secondary-300/80 mt-0.5 flex items-center gap-1">
                          <i className="ri-map-pin-line text-xs"></i>
                          {item.locations}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Benefícios da Rede */}
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-8 md:p-12 mt-4">
          <h3 className="text-2xl font-bold text-white text-center mb-10">
            Benefícios da Nossa Rede Credenciada
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-4">
                  <i className={`${benefit.icon} text-2xl text-white`}></i>
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{benefit.title}</h4>
                <p className="text-sm text-primary-100">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            Quer verificar cobertura na sua região ou saber mais sobre nossa rede credenciada?
          </p>
          <a
            href="https://wa.me/5511972553856"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-secondary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-secondary-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-whatsapp-line text-xl"></i>
            Consulte Nossa Equipe
          </a>
        </div>
      </div>
    </section>
  );
}

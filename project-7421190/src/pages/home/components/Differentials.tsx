
export default function Differentials() {
  const differentials = [
    {
      icon: 'ri-user-heart-line',
      title: 'Atendimento especializado em SST',
      description: 'Equipe técnica qualificada com profundo conhecimento em Saúde e Segurança do Trabalho'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Conformidade garantida com as NRs e eSocial',
      description: 'Mantemos sua empresa sempre em dia com todas as normas regulamentadoras e obrigações do eSocial'
    },
    {
      icon: 'ri-heart-pulse-line',
      title: 'Custo-benefício inteligente com foco em prevenção',
      description: 'Investimento que evita multas, processos e prejuízos muito maiores no futuro'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-secondary-50/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Por que escolher a DCARE
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Diferenciais que fazem da DCARE a melhor escolha para a saúde ocupacional da sua empresa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {differentials.map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all border-b-4 border-secondary-500">
              <div className="flex items-center justify-center w-16 h-16 bg-secondary-100 rounded-full mb-6">
                <i className={`${item.icon} text-3xl text-secondary-600`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

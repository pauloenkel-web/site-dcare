
export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Diagnóstico da sua empresa',
      description: 'Analisamos a situação atual da sua empresa e identificamos todas as necessidades de conformidade legal.',
      icon: 'ri-search-line'
    },
    {
      number: '02',
      title: 'Organização e regularização dos documentos',
      description: 'Estruturamos e regularizamos toda a documentação obrigatória de Saúde e Segurança do Trabalho.',
      icon: 'ri-file-list-3-line'
    },
    {
      number: '03',
      title: 'Execução dos Treinamentos das NRs',
      description: 'Realizamos os treinamentos das Normas Regulamentadoras por engenheiros especializados e oferecemos certificados de participação por colaborador, nas modalidades presencial e online.',
      icon: 'ri-heart-pulse-line'
    },
    {
      number: '04',
      title: 'Acompanhamento contínuo e suporte preventivo',
      description: 'Mantemos sua empresa sempre em dia com acompanhamento constante e orientação preventiva.',
      icon: 'ri-shield-check-line'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary-50/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Como funciona na prática
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Um processo simples e eficiente para manter sua empresa protegida e em conformidade
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all h-full border-t-4 border-primary-500">
                <div className="flex items-center justify-center w-16 h-16 bg-primary-500 rounded-full mb-6">
                  <i className={`${step.icon} text-3xl text-white`}></i>
                </div>
                <div className="text-5xl font-bold text-primary-100 mb-4">{step.number}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <i className="ri-arrow-right-line text-3xl text-primary-500"></i>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

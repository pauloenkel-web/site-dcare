
export default function SocialProof() {
  const segments = [
    { icon: 'ri-store-2-line', name: 'Comércios' },
    { icon: 'ri-hospital-line', name: 'Clínicas' },
    { icon: 'ri-building-line', name: 'Escritórios' },
    { icon: 'ri-truck-line', name: 'Transportadoras' },
    { icon: 'ri-hammer-line', name: 'Construção Civil' },
    { icon: 'ri-factory-line', name: 'Indústrias' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-secondary-50/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Atendemos empresas de diversos segmentos
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Nossa expertise em Saúde e Segurança do Trabalho abrange diferentes setores da economia, oferecendo soluções personalizadas para cada tipo de negócio
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {segments.map((segment, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all text-center group cursor-pointer">
              <div className="flex items-center justify-center w-16 h-16 bg-secondary-100 rounded-full mx-auto mb-4 group-hover:bg-secondary-500 transition-colors">
                <i className={`${segment.icon} text-3xl text-secondary-600 group-hover:text-white transition-colors`}></i>
              </div>
              <p className="text-sm font-semibold text-gray-900">{segment.name}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-secondary-500 to-secondary-700 rounded-2xl p-8 md:p-12 text-center text-white shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="text-5xl font-bold mb-2">+500</div>
              <div className="text-lg text-secondary-100">Empresas atendidas</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">100%</div>
              <div className="text-lg text-secondary-100">Conformidade legal</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

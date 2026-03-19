
export default function Certifications() {
  const certifications = [
    {
      icon: 'ri-award-line',
      title: 'CRM',
      description: 'Especialistas com registro no Conselho Regional de Medicina',
      color: 'from-primary-600 to-primary-700'
    },
    {
      icon: 'ri-verified-badge-line',
      title: 'CREA',
      description: 'Responsáveis técnicos com registro no Conselho Regional de Engenharia',
      color: 'from-secondary-600 to-secondary-700'
    },
    {
      icon: 'ri-file-shield-2-line',
      title: 'eSocial',
      description: 'Empresa habilitada para envio de eventos SST',
      color: 'from-primary-700 to-primary-800'
    }
  ];

  const qualitySeals = [
    {
      icon: 'ri-customer-service-2-line',
      title: 'Atendimento Humanizado',
      subtitle: 'Excelência no cuidado'
    },
    {
      icon: 'ri-time-line',
      title: 'Agilidade Garantida',
      subtitle: 'Prazos cumpridos'
    },
    {
      icon: 'ri-lock-line',
      title: 'Dados Protegidos',
      subtitle: 'LGPD'
    },
    {
      icon: 'ri-team-line',
      title: 'Equipe Especializada',
      subtitle: 'Profissionais qualificados'
    },
    {
      icon: 'ri-checkbox-circle-line',
      title: 'Conformidade Total',
      subtitle: 'NRs atualizadas'
    },
    {
      icon: 'ri-heart-pulse-line',
      title: 'Foco na Prevenção',
      subtitle: 'Saúde em primeiro lugar'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary-100 text-secondary-700 rounded-full text-sm font-semibold mb-4">
            Credibilidade e Confiança
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Certificações e Selos de Qualidade
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A DCARE mantém as mais importantes certificações do setor, garantindo excelência técnica e conformidade em todos os serviços prestados
          </p>
        </div>

        {/* Certificações principais */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <div 
              key={index} 
              className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-95`}></div>
              <div className="relative p-8 text-center text-white">
                <div className="flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                  <i className={`${cert.icon} text-4xl`}></i>
                </div>
                <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                <p className="text-sm text-white/90">{cert.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Selos de qualidade */}
        <div className="bg-gradient-to-br from-gray-50 to-secondary-50/30 rounded-3xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-10">
            Nossos Compromissos de Qualidade
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {qualitySeals.map((seal, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300 text-center group cursor-pointer w-40"
              >
                <div className={`flex items-center justify-center w-14 h-14 ${index % 2 === 0 ? 'bg-gradient-to-br from-secondary-500 to-secondary-600' : 'bg-gradient-to-br from-primary-500 to-primary-600'} rounded-full mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <i className={`${seal.icon} text-2xl text-white`}></i>
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-1">{seal.title}</h4>
                <p className="text-xs text-gray-500">{seal.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Barra de parceiros/associações */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-500 mb-6 uppercase tracking-wider font-medium">
            Associações e Parcerias
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            <div className="flex items-center gap-3 text-gray-400 hover:text-primary-600 transition-colors cursor-pointer">
              <div className="flex items-center justify-center w-12 h-12">
                <i className="ri-government-line text-3xl"></i>
              </div>
              <span className="text-sm font-semibold">Ministério do Trabalho</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400 hover:text-primary-600 transition-colors cursor-pointer">
              <div className="flex items-center justify-center w-12 h-12">
                <i className="ri-hospital-line text-3xl"></i>
              </div>
              <span className="text-sm font-semibold">ANAMT</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400 hover:text-primary-600 transition-colors cursor-pointer">
              <div className="flex items-center justify-center w-12 h-12">
                <i className="ri-shield-star-line text-3xl"></i>
              </div>
              <span className="text-sm font-semibold">ABNT</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400 hover:text-primary-600 transition-colors cursor-pointer">
              <div className="flex items-center justify-center w-12 h-12">
                <i className="ri-building-2-line text-3xl"></i>
              </div>
              <span className="text-sm font-semibold">SOBES</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

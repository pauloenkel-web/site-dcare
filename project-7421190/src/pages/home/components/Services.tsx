import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    {
      icon: 'ri-file-shield-2-line',
      title: 'PGR',
      subtitle: 'Programa de Gerenciamento de Riscos',
      description: 'Gerenciamento completo de riscos ocupacionais conforme NR-01, identificando, avaliando e controlando os riscos presentes no ambiente de trabalho.',
      image: 'https://readdy.ai/api/search-image?query=occupational-health-specialist-reviewing-workplace-safety-documents-and-risk-assessment-forms-in-modern-medical-office-with-white-and-teal-decor-professional-healthcare-setting-clean-organized-desk-with-laptop-and-papers&width=600&height=400&seq=service-pgr-health-003&orientation=landscape',
      slug: 'pgr'
    },
    {
      icon: 'ri-heart-pulse-line',
      title: 'PCMSO',
      subtitle: 'Programa de Controle Médico de Saúde Ocupacional',
      description: 'Controle médico completo e coordenação de exames ocupacionais para monitoramento da saúde dos trabalhadores.',
      image: 'https://readdy.ai/api/search-image?query=occupational-medicine-doctor-in-white-coat-consulting-with-patient-in-bright-modern-clinic-with-medical-equipment-stethoscope-blood-pressure-monitor-teal-and-white-color-scheme-healthcare-professional-caring-atmosphere&width=600&height=400&seq=service-pcmso-health-004&orientation=landscape',
      slug: 'pcmso'
    },
    {
      icon: 'ri-file-text-line',
      title: 'LTCAT',
      subtitle: 'Laudo Técnico das Condições Ambientais do Trabalho',
      description: 'Laudos técnicos detalhados das condições ambientais de trabalho e respaldo previdenciário para aposentadoria especial.',
      image: 'https://readdy.ai/api/search-image?query=occupational-health-technician-analyzing-workplace-environmental-conditions-with-measurement-equipment-in-office-setting-professional-documentation-and-technical-report-writing-white-and-teal-color-scheme-clean-modern&width=600&height=400&seq=service-ltcat-health-006&orientation=landscape',
      slug: 'ltcat'
    },
    {
      icon: 'ri-stethoscope-line',
      title: 'Atestados de Saúde Ocupacional',
      subtitle: 'Admissional, Periódico, Retorno, Mudança de Risco e Demissional',
      description: 'Realização de todos os ASOs: admissional, periódico, retorno ao trabalho, mudança de risco e demissional.',
      image: 'https://readdy.ai/api/search-image?query=medical-professional-performing-occupational-health-examination-on-employee-in-clean-modern-clinic-with-medical-equipment-audiometry-vision-test-blood-pressure-white-and-teal-medical-environment-friendly-doctor&width=600&height=400&seq=service-exames-health-005&orientation=landscape',
      slug: 'exames-ocupacionais'
    },
    {
      icon: 'ri-mental-health-line',
      title: 'Avaliação Psicossocial',
      subtitle: 'Nova exigência da NR-1',
      description: 'A avaliação psicossocial é o processo que identifica, analisa e controla fatores do trabalho que afetam a saúde mental e emocional dos trabalhadores.',
      image: 'https://readdy.ai/api/search-image?query=psychologist-conducting-occupational-mental-health-assessment-with-employee-in-comfortable-private-office-setting-supportive-conversation-professional-healthcare-environment-white-and-teal-calming-atmosphere&width=600&height=400&seq=service-psico-health-008&orientation=landscape',
      slug: 'avaliacao-psicossocial'
    },
    {
      icon: 'ri-test-tube-line',
      title: 'Exames Complementares',
      subtitle: 'Monitoramento da Saúde do Trabalhador',
      description: 'Os Exames Complementares são exames adicionais ao ASO, solicitados conforme os riscos ocupacionais identificados no PGR e definidos no PCMSO.',
      image: 'https://readdy.ai/api/search-image?query=medical-laboratory-technician-performing-occupational-health-complementary-exams-audiometry-spirometry-vision-test-blood-test-in-modern-clinical-environment-white-teal-tones-professional-healthcare-setting-clean-organized&width=600&height=400&seq=service-exames-comp-health-014&orientation=landscape',
      slug: 'exames-complementares'
    },
    {
      icon: 'ri-graduation-cap-line',
      title: 'Treinamentos das NRs',
      subtitle: 'Capacitações Obrigatórias',
      description: 'Treinamentos e capacitações obrigatórias conforme as Normas Regulamentadoras aplicáveis à sua empresa.',
      image: 'https://readdy.ai/api/search-image?query=occupational-health-instructor-teaching-workplace-safety-training-to-group-of-employees-in-modern-training-room-with-presentation-screen-first-aid-demonstration-white-and-teal-professional-educational-setting&width=600&height=400&seq=service-training-health-009&orientation=landscape',
      slug: 'treinamentos'
    },
    {
      icon: 'ri-cloud-line',
      title: 'Gestão do eSocial',
      subtitle: 'Envio Correto dos Eventos SST',
      description: 'Gestão completa do eSocial com envio correto de todos os eventos de Saúde e Segurança do Trabalho.',
      image: 'https://readdy.ai/api/search-image?query=healthcare-professional-working-on-computer-managing-digital-health-records-and-esocial-compliance-system-modern-medical-office-with-multiple-screens-showing-data-white-and-teal-organized-workspace&width=600&height=400&seq=service-esocial-health-010&orientation=landscape',
      slug: 'esocial'
    },
    {
      icon: 'ri-hand-heart-line',
      title: 'Assessoria Ocupacional Completa',
      subtitle: 'Acompanhamento Contínuo',
      description: 'Acompanhamento contínuo e assessoria completa em todas as questões de Saúde e Segurança do Trabalho.',
      image: 'https://readdy.ai/api/search-image?query=occupational-health-consultant-meeting-with-business-manager-in-modern-office-discussing-workplace-health-programs-friendly-professional-consultation-documents-and-laptop-on-table-white-and-teal-color-scheme&width=600&height=400&seq=service-assessoria-health-011&orientation=landscape',
      slug: 'assessoria-ocupacional'
    },
    {
      icon: 'ri-bar-chart-grouped-line',
      title: 'DRPS',
      subtitle: 'Diagnóstico de Riscos Psicossociais',
      description: 'É o documento técnico que identifica, avalia e controla os riscos psicossociais presentes no ambiente de trabalho, em atendimento à nova NR-1 e integrado ao PGR.',
      image: 'https://readdy.ai/api/search-image?query=occupational-psychologist-analyzing-workplace-psychosocial-risk-factors-with-charts-and-documents-in-modern-corporate-office-professional-health-assessment-teal-white-tones-clean-organized-environment-mental-health-at-work&width=600&height=400&seq=service-drps-health-012&orientation=landscape',
      slug: 'drps'
    },
    {
      icon: 'ri-mental-health-line',
      title: 'Saúde Mental',
      subtitle: 'Programas Contínuos de Saúde Mental',
      description: 'Os Programas Contínuos de Saúde Mental funcionam como a manutenção preventiva da saúde mental da empresa, exigidos pela NR-1 para toda e qualquer empresa.',
      image: 'https://readdy.ai/api/search-image?query=mental-health-professional-leading-group-wellness-session-in-bright-modern-corporate-office-employees-engaged-in-mindfulness-activity-supportive-environment-teal-white-tones-occupational-health-wellbeing-program&width=600&height=400&seq=service-saude-mental-health-013&orientation=landscape',
      slug: 'saude-mental'
    },
    {
      icon: 'ri-profile-line',
      title: 'PPP',
      subtitle: 'Perfil Profissiográfico Previdenciário',
      description: 'Elaboração do Perfil Profissiográfico Previdenciário com histórico completo das condições de trabalho do colaborador.',
      image: 'https://readdy.ai/api/search-image?query=healthcare-administrator-organizing-employee-medical-records-and-occupational-history-documents-in-modern-office-with-organized-filing-system-computer-screen-showing-data-white-and-teal-professional-environment&width=600&height=400&seq=service-ppp-health-007&orientation=landscape',
      slug: 'ppp'
    },
  ];

  return (
    <section id="servicos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Soluções essenciais para prevenção de riscos e conformidade legal
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-product-shop>
          {services.map((service, index) => (
            <Link 
              key={index} 
              to={`/servicos/${service.slug}`}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-200 group cursor-pointer"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img 
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex items-center justify-center w-12 h-12 bg-secondary-500 rounded-full">
                  <i className={`${service.icon} text-2xl text-white`}></i>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-sm text-secondary-600 font-semibold mb-3">{service.subtitle}</p>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{service.description}</p>
                
                <span className="text-secondary-600 font-semibold text-sm hover:text-secondary-700 transition-colors flex items-center gap-2 whitespace-nowrap">
                  Saiba mais
                  <i className="ri-arrow-right-line"></i>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

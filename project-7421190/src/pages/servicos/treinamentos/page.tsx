import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import ServicePageLayout from '../components/ServicePageLayout';

export default function TreinamentosPage() {
  const serviceData = {
    title: 'Treinamentos das NRs',
    subtitle: 'Capacitações Obrigatórias em Segurança do Trabalho',
    description: 'Oferecemos todos os treinamentos obrigatórios pelas Normas Regulamentadoras, com instrutores qualificados e certificados válidos. Capacite sua equipe e mantenha sua empresa em conformidade.',
    heroImage: 'https://readdy.ai/api/search-image?query=professional-safety-instructor-teaching-workplace-safety-training-course-to-workers-in-modern-training-room-with-presentation-screen-showing-safety-procedures-clean-corporate-environment-teal-and-white-color-scheme&width=1920&height=800&seq=treinamentos-hero-001&orientation=landscape',
    features: [
      {
        icon: 'ri-building-2-line',
        title: 'NR-35 - Trabalho em Altura',
        description: 'Capacitação para trabalhos acima de 2 metros, incluindo uso de EPIs, técnicas de resgate e prevenção de quedas.'
      },
      {
        icon: 'ri-door-lock-line',
        title: 'NR-33 - Espaço Confinado',
        description: 'Treinamento para trabalhadores autorizados, vigias e supervisores de entrada em espaços confinados.'
      },
      {
        icon: 'ri-flashlight-line',
        title: 'NR-10 - Segurança em Eletricidade',
        description: 'Curso básico e complementar (SEP) para profissionais que trabalham com instalações elétricas.'
      },
      {
        icon: 'ri-fire-line',
        title: 'Brigada de Incêndio',
        description: 'Formação de brigadistas para prevenção e combate a incêndios, primeiros socorros e evacuação.'
      },
      {
        icon: 'ri-first-aid-kit-line',
        title: 'Primeiros Socorros',
        description: 'Capacitação em atendimento de emergência, RCP, uso de DEA e procedimentos de socorro.'
      },
      {
        icon: 'ri-tools-line',
        title: 'Outros Treinamentos das NRs',
        description: 'NR-11 (empilhadeira), NR-12 (máquinas), NR-18 (construção), NR-20 (inflamáveis) e outros.'
      }
    ],
    benefits: [
      { text: 'Instrutores qualificados e experientes' },
      { text: 'Certificados válidos em todo território nacional' },
      { text: 'Material didático completo incluso' },
      { text: 'Conformidade com todas as NRs aplicáveis' },
      { text: 'Registro e controle de validade dos certificados' },
      { text: 'Treinamento online ou in company' }
    ],
    process: [
      'Identificação das necessidades de treinamento da empresa',
      'Planejamento do cronograma de capacitações',
      'Realização dos treinamentos com parte teórica e prática',
      'Avaliação de aprendizagem dos participantes',
      'Emissão dos certificados e registro no sistema'
    ],
    faqs: [
      {
        question: 'Qual a validade dos treinamentos de NR?',
        answer: 'A validade varia conforme cada NR. Por exemplo: NR-35 e NR-33 têm validade de 2 anos, NR-10 básico de 2 anos e reciclagem a cada 2 anos. Consulte-nos para verificar a validade específica de cada treinamento.'
      },
      {
        question: 'Vocês realizam treinamentos in company?',
        answer: 'Sim, realizamos treinamentos na sua empresa, adaptando o conteúdo à realidade do seu ambiente de trabalho. Essa modalidade é ideal para turmas maiores e otimiza o tempo dos colaboradores.'
      },
      {
        question: 'Os certificados são válidos para fiscalização?',
        answer: 'Sim, todos os nossos certificados são emitidos conforme as exigências das Normas Regulamentadoras e são válidos para apresentação em fiscalizações do Ministério do Trabalho.'
      },
      {
        question: 'Qual o número mínimo de participantes por turma?',
        answer: 'Para treinamentos abertos, não há número mínimo. Para treinamentos in company, geralmente trabalhamos com turmas a partir de 5 participantes, mas podemos avaliar casos específicos.'
      }
    ],
    relatedServices: [
      { title: 'Avaliação Psicossocial', slug: 'avaliacao-psicossocial', icon: 'ri-mental-health-line' },
      { title: 'PGR', slug: 'pgr', icon: 'ri-shield-check-line' },
      { title: 'PCMSO', slug: 'pcmso', icon: 'ri-heart-pulse-line' }
    ]
  };

  return (
    <>
      <Header />
      <ServicePageLayout {...serviceData} />
      <Footer />
    </>
  );
}

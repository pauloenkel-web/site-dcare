import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import ServicePageLayout from '../components/ServicePageLayout';

export default function AssessoriaOcupacionalPage() {
  const serviceData = {
    title: 'Assessoria Ocupacional Completa',
    subtitle: 'Acompanhamento Contínuo em SST',
    description: 'Nossa assessoria ocupacional completa oferece acompanhamento contínuo de todas as obrigações de Saúde e Segurança do Trabalho. Tenha um parceiro especializado cuidando de toda a burocracia enquanto você foca no seu negócio.',
    heroImage: 'https://readdy.ai/api/search-image?query=professional-business-consultant-meeting-with-company-executives-discussing-occupational-health-strategy-in-modern-conference-room-with-documents-and-laptop-clean-corporate-environment-teal-and-white-color-scheme&width=1920&height=800&seq=assessoria-hero-001&orientation=landscape',
    features: [
      {
        icon: 'ri-file-search-line',
        title: 'Consultoria em Caso Concreto',
        description: 'Orientação especializada para situações específicas do dia a dia da empresa em Saúde e Segurança do Trabalho.'
      },
      {
        icon: 'ri-user-settings-line',
        title: 'Gerenciamento Contratual',
        description: 'Acompanhamento completo nas admissões, periódicos, demissões, afastamentos e mudanças de risco dos colaboradores, com atualização no eSocial em tempo real.'
      },
      {
        icon: 'ri-checkbox-multiple-line',
        title: 'Análise de Obrigatoriedades',
        description: 'Diagnóstico das obrigatoriedades pendentes e quitadas, além de diagnóstico da visibilidade da empresa no eSocial no quesito SST.'
      },
      {
        icon: 'ri-shield-check-line',
        title: 'Fichas de EPI',
        description: 'Elaboração, controle e atualização das fichas de Equipamentos de Proteção Individual de todos os colaboradores.'
      },
      {
        icon: 'ri-calendar-check-line',
        title: 'Gerenciamento de Treinamentos',
        description: 'Controle dos treinamentos realizados e pendentes, com emissão e controle de certificados para manter a empresa em conformidade.'
      },
      {
        icon: 'ri-hospital-line',
        title: 'Agendamento de Exames Complementares',
        description: 'Agendamento de exames complementares dos colaboradores, garantindo agilidade e organização no processo.'
      },
      {
        icon: 'ri-notification-badge-line',
        title: 'Assessoria em Notificações',
        description: 'Suporte especializado em caso de notificação de órgãos fiscalizadores, orientando a empresa na resposta e regularização.'
      }
    ],
    benefits: [
      { text: 'Tranquilidade total com a gestão de SST' },
      { text: 'Redução de custos com multas e processos' },
      { text: 'Atendimento personalizado às necessidades da empresa' },
      { text: 'Conformidade garantida com todas as NRs' },
      { text: 'Suporte em fiscalizações e notificações' },
      { text: 'Foco no seu negócio enquanto cuidamos da burocracia' }
    ],
    process: [
      'Diagnóstico completo da situação atual de SST e visibilidade no eSocial',
      'Análise das obrigatoriedades pendentes e elaboração do plano de regularização',
      'Gerenciamento contratual: admissões, periódicos, demissões e afastamentos',
      'Controle de treinamentos, fichas de EPI e certificados',
      'Acompanhamento contínuo com atualização em tempo real no eSocial'
    ],
    faqs: [
      {
        question: 'O que está incluso na Assessoria em SST?',
        answer: 'A assessoria inclui: consultoria em caso concreto; gerenciamento contratual nas admissões, periódicos, demissões, afastamentos e mudanças de risco; atualização no eSocial em tempo real; análise das obrigatoriedades pendentes e quitadas; fichas de EPI; diagnóstico da visibilidade no eSocial; agendamento de exames complementares dos colaboradores; gerenciamento de treinamentos realizados e pendentes; emissão e controle de certificados; e assessoria em caso de notificação.'
      },
      {
        question: 'Qual o diferencial da assessoria contínua?',
        answer: 'Diferente de serviços pontuais, a assessoria contínua oferece acompanhamento preventivo, antecipando problemas e mantendo sua empresa sempre em conformidade. Você tem uma equipe especializada à disposição durante todo o ano.'
      },
      {
        question: 'A assessoria atende empresas de qualquer porte?',
        answer: 'Sim, atendemos desde microempresas até grandes corporações. O escopo da assessoria é adaptado conforme o porte, número de funcionários e riscos específicos de cada empresa.'
      },
      {
        question: 'Como funciona o suporte em caso de notificação?',
        answer: 'Em caso de notificação de órgãos fiscalizadores, nossa equipe orienta sobre os documentos a serem apresentados, acompanha o processo e auxilia na resposta e regularização junto ao órgão competente.'
      }
    ],
    relatedServices: [
      { title: 'PGR', slug: 'pgr', icon: 'ri-shield-check-line' },
      { title: 'PCMSO', slug: 'pcmso', icon: 'ri-heart-pulse-line' },
      { title: 'Gestão do eSocial', slug: 'esocial', icon: 'ri-government-line' }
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

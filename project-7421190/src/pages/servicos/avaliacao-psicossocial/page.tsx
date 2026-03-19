import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import ServicePageLayout from '../components/ServicePageLayout';

export default function AvaliacaoPsicossocialPage() {
  const serviceData = {
    title: 'Avaliação Psicossocial',
    subtitle: 'Nova exigência da NR-1',
    description: 'A avaliação psicossocial é o processo que identifica, analisa e controla fatores do trabalho que afetam a saúde mental e emocional dos trabalhadores. Realizamos avaliações completas com psicólogos especializados em saúde ocupacional.',
    heroImage: 'https://readdy.ai/api/search-image?query=professional-psychologist-conducting-one-on-one-consultation-with-employee-in-modern-corporate-office-mental-health-occupational-assessment-calm-clinical-environment-natural-light-teal-white-tones-professional-setting&width=1920&height=800&seq=psicossocial-hero-002&orientation=landscape',
    features: [
      {
        icon: 'ri-team-line',
        title: 'Para Todas as Funções',
        description: 'A avaliação psicossocial é realizada para todos os colaboradores da empresa, independentemente da função ou nível de risco da atividade — não apenas para funções de risco.'
      },
      {
        icon: 'ri-user-heart-line',
        title: 'Consulta com Psicólogo',
        description: 'Cada colaborador passa por uma consulta individual com psicólogo especializado em saúde ocupacional, garantindo uma avaliação completa e humanizada.'
      },
      {
        icon: 'ri-mental-health-line',
        title: 'Identificação de Fatores Psicossociais',
        description: 'Identificamos, analisamos e controlamos os fatores do trabalho que afetam a saúde mental e emocional dos trabalhadores, como estresse, pressão e sobrecarga.'
      },
      {
        icon: 'ri-shield-check-line',
        title: 'Conformidade com a NR-1',
        description: 'Garantimos que sua empresa esteja em total conformidade com as novas exigências da NR-1 referentes à saúde psicossocial no ambiente de trabalho.'
      },
      {
        icon: 'ri-file-paper-2-line',
        title: 'Parecer psicossocial assinado',
        description: 'Parecer psicossocial assinado por psicólogo registrado no CRP.'
      }
    ],
    benefits: [
      { text: 'Conformidade com a nova exigência da NR-1' },
      { text: 'Avaliação realizada para todos os colaboradores, sem exceção' },
      { text: 'Identificação precoce de riscos à saúde mental no trabalho' },
      { text: 'Proteção jurídica e redução de passivos trabalhistas' },
      { text: 'Pareceres emitidos por psicólogos especializados em saúde ocupacional' },
      { text: 'Integração com PCMSO' }
    ],
    process: [
      'Mapeamento de todos os colaboradores e planejamento das avaliações',
      'Agendamento das consultas individuais com psicólogo',
      'Entrevista psicológica e aplicação de instrumentos validados',
      'Análise dos resultados e identificação de fatores de risco psicossocial',
      'Emissão do parecer e integração ao PCMSO da empresa'
    ],
    faqs: [
      {
        question: 'A avaliação psicossocial é obrigatória para todos os colaboradores?',
        answer: 'Sim. Com a atualização da NR-1, a avaliação psicossocial passou a ser exigida para todos os colaboradores, independentemente da função. Não se trata apenas de funções de risco — todos devem passar pela consulta com psicólogo.'
      },
      {
        question: 'O que é avaliado na avaliação psicossocial?',
        answer: 'São identificados e analisados fatores do trabalho que afetam a saúde mental e emocional dos trabalhadores, como estresse, pressão, relacionamentos interpessoais, carga de trabalho e outros aspectos do ambiente organizacional.'
      },
      {
        question: 'Quem realiza a avaliação psicossocial na DCare?',
        answer: 'As avaliações são conduzidas por psicólogos especializados em saúde ocupacional, com registro ativo no CRP, garantindo validade técnica e legal dos laudos emitidos.'
      }
    ],
    relatedServices: [
      { title: 'PCMSO', slug: 'pcmso', icon: 'ri-heart-pulse-line' },
      { title: 'PGR', slug: 'pgr', icon: 'ri-file-shield-2-line' },
      { title: 'Treinamentos das NRs', slug: 'treinamentos', icon: 'ri-presentation-line' }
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

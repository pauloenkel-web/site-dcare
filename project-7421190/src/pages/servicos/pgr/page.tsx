
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import ServicePageLayout from '../components/ServicePageLayout';

export default function PGRPage() {
  const serviceData = {
    title: 'PGR',
    customCTA: 'Precisa implementar o SST na sua empresa?',
    subtitle: 'Programa de Gerenciamento de Riscos',
    description: 'O PGR é o documento obrigatório que identifica, avalia e controla os riscos ocupacionais da sua empresa, conforme a NR-01. A DCARE elabora seu PGR de forma completa, garantindo conformidade legal e proteção para seus colaboradores.',
    heroImage: 'https://readdy.ai/api/search-image?query=professional-occupational-safety-engineer-analyzing-workplace-risks-in-modern-office-environment-with-documents-and-laptop-showing-risk-assessment-charts-clean-corporate-setting-with-teal-and-white-color-scheme-safety-management-professional-consultation&width=1920&height=800&seq=pgr-hero-001&orientation=landscape',
    features: [
      {
        icon: 'ri-search-eye-line',
        title: 'Identificação de Perigos',
        description: 'Levantamento completo de todos os perigos e riscos presentes no ambiente de trabalho da sua empresa.'
      },
      {
        icon: 'ri-bar-chart-box-line',
        title: 'Avaliação de Riscos',
        description: 'Análise detalhada da probabilidade e severidade de cada risco identificado, com classificação por prioridade.'
      },
      {
        icon: 'ri-shield-check-line',
        title: 'Medidas de Controle',
        description: 'Definição de ações preventivas e corretivas para eliminar ou minimizar os riscos ocupacionais.'
      },
      {
        icon: 'ri-file-list-3-line',
        title: 'Inventário de Riscos',
        description: 'Documento completo com todos os riscos mapeados, suas fontes e medidas de prevenção aplicáveis.'
      },
      {
        icon: 'ri-calendar-check-line',
        title: 'Plano de Ação',
        description: 'Cronograma detalhado com prazos e responsáveis pela implementação das medidas de controle.'
      },
      {
        icon: 'ri-refresh-line',
        title: 'Revisão Periódica',
        description: 'Atualização contínua do programa conforme mudanças nos processos ou novas exigências legais.'
      }
    ],
    benefits: [
      { text: 'Conformidade total com a NR-01 e demais normas regulamentadoras' },
      { text: 'Proteção contra multas que podem ultrapassar R$ 200.000' },
      { text: 'Redução de acidentes e doenças ocupacionais' },
      { text: 'Ambiente de trabalho mais seguro e produtivo' },
      { text: 'Documentação completa para fiscalizações' },
      { text: 'Integração com eSocial e demais obrigações' }
    ],
    process: [
      'Visita técnica para conhecer sua empresa e processos',
      'Identificação e avaliação de todos os riscos ocupacionais',
      'Elaboração do inventário de riscos e plano de ação',
      'Entrega do PGR completo e orientações de implementação',
      'Acompanhamento contínuo e revisões periódicas'
    ],
    faqs: [
      {
        question: 'O PGR é obrigatório para todas as empresas?',
        answer: 'Sim, desde janeiro de 2022, o PGR é obrigatório para todas as empresas que possuem funcionários registrados, independente do porte ou segmento de atuação, conforme a NR-01.'
      },
      {
        question: 'Qual a diferença entre PGR e PPRA?',
        answer: 'O PGR substituiu o PPRA a partir de 2022. Enquanto o PPRA focava apenas em riscos ambientais, o PGR abrange todos os tipos de riscos ocupacionais (físicos, químicos, biológicos, ergonômicos e de acidentes).'
      },
      {
        question: 'Com que frequência o PGR deve ser atualizado?',
        answer: 'O PGR deve ser revisado sempre que houver mudanças nos processos de trabalho, após acidentes ou doenças ocupacionais, quando identificados novos riscos, ou no mínimo a cada 1 ano.'
      },
      {
        question: 'Qual a multa por não ter o PGR?',
        answer: 'As multas por ausência ou irregularidades no PGR variam de R$ 2.000 a R$ 200.000, dependendo da gravidade e reincidência, podendo ser aplicadas por trabalhador exposto ao risco.'
      }
    ],
    relatedServices: [
      { title: 'PCMSO', slug: 'pcmso', icon: 'ri-heart-pulse-line' },
      { title: 'LTCAT', slug: 'ltcat', icon: 'ri-file-text-line' },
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

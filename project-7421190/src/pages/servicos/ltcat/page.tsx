
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import ServicePageLayout from '../components/ServicePageLayout';

export default function LTCATPage() {
  const serviceData = {
    title: 'LTCAT',
    subtitle: 'Laudo Técnico das Condições Ambientais do Trabalho',
    description: 'O LTCAT é o documento que comprova as condições ambientais de trabalho para fins previdenciários. Elaboramos laudos técnicos precisos que garantem o correto enquadramento de aposentadoria especial e proteção jurídica para sua empresa.',
    heroImage: 'https://readdy.ai/api/search-image?query=occupational-safety-technician-measuring-workplace-environmental-conditions-with-professional-equipment-noise-meter-light-meter-in-industrial-setting-clean-professional-assessment-teal-and-white-color-scheme-technical-evaluation&width=1920&height=800&seq=ltcat-hero-001&orientation=landscape',
    features: [
      {
        icon: 'ri-sound-module-line',
        title: 'Avaliação de Ruído',
        description: 'Medição dos níveis de ruído ocupacional com equipamentos calibrados e metodologia conforme NHO-01.'
      },
      {
        icon: 'ri-temp-hot-line',
        title: 'Avaliação de Calor',
        description: 'Análise de sobrecarga térmica através do IBUTG conforme NR-15 e NHO-06.'
      },
      {
        icon: 'ri-flask-line',
        title: 'Agentes Químicos',
        description: 'Identificação e quantificação de agentes químicos presentes no ambiente de trabalho.'
      },
      {
        icon: 'ri-virus-line',
        title: 'Agentes Biológicos',
        description: 'Avaliação qualitativa dos riscos biológicos conforme NR-15 e legislação previdenciária.'
      },
      {
        icon: 'ri-file-chart-line',
        title: 'Laudo Técnico Completo',
        description: 'Documento detalhado com todas as avaliações, conclusões e enquadramento previdenciário.'
      },
      {
        icon: 'ri-history-line',
        title: 'Histórico Laboral',
        description: 'Registro das condições de trabalho ao longo do tempo para comprovação junto ao INSS.'
      }
    ],
    benefits: [
      { text: 'Enquadramento correto para aposentadoria especial' },
      { text: 'Proteção contra ações trabalhistas e previdenciárias' },
      { text: 'Base técnica para elaboração do PPP' },
      { text: 'Comprovação documental para fiscalizações do INSS' },
      { text: 'Definição correta das alíquotas do FAP/RAT' },
      { text: 'Respaldo jurídico em processos de insalubridade' }
    ],
    process: [
      'Visita técnica para reconhecimento do ambiente de trabalho',
      'Medições ambientais com equipamentos calibrados',
      'Análise dos resultados e enquadramento legal',
      'Elaboração do laudo técnico completo',
      'Entrega e orientações sobre o documento'
    ],
    faqs: [
      {
        question: 'Qual a diferença entre LTCAT e Laudo de Insalubridade?',
        answer: 'O LTCAT tem finalidade previdenciária (aposentadoria especial), enquanto o Laudo de Insalubridade tem finalidade trabalhista (pagamento de adicional). Embora avaliem condições semelhantes, têm objetivos e critérios diferentes.'
      },
      {
        question: 'Quando o LTCAT deve ser atualizado?',
        answer: 'O LTCAT deve ser atualizado sempre que houver mudanças no ambiente de trabalho, nos processos produtivos, ou quando solicitado pelo INSS. Recomenda-se revisão a cada 1 ano ou quando houver alterações significativas.'
      },
      {
        question: 'Quem pode elaborar o LTCAT?',
        answer: 'O LTCAT deve ser elaborado por Médico do Trabalho ou Engenheiro de Segurança do Trabalho, conforme determina a legislação previdenciária.'
      },
    
    ],
    relatedServices: [
      { title: 'PPP', slug: 'ppp', icon: 'ri-profile-line' },
      { title: 'PGR', slug: 'pgr', icon: 'ri-shield-check-line' },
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

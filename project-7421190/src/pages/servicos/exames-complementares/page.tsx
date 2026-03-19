
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import ServicePageLayout from '../components/ServicePageLayout';

export default function ExamesComplementaresPage() {
  const serviceData = {
    title: 'Exames Complementares',
    subtitle: 'Monitoramento da Saúde do Trabalhador',
    description: 'Os Exames Complementares são exames adicionais ao ASO, solicitados conforme os riscos ocupacionais identificados no PGR e definidos no PCMSO. Eles servem para monitorar a saúde do trabalhador, prevenir agravos e comprovar conformidade legal.',
    heroImage: 'https://readdy.ai/api/search-image?query=medical-laboratory-technician-performing-occupational-health-complementary-exams-audiometry-spirometry-vision-test-blood-test-in-modern-clinical-environment-white-teal-tones-professional-healthcare-setting-clean-organized&width=1920&height=800&seq=exames-comp-hero-001&orientation=landscape',
    features: [
      {
        icon: 'ri-ear-line',
        title: 'Audiometria',
        description: 'Avaliação da capacidade auditiva do trabalhador, obrigatória para funções expostas a ruído acima dos limites de tolerância definidos pela NR-15.'
      },
      {
        icon: 'ri-lungs-line',
        title: 'Espirometria',
        description: 'Avaliação da função pulmonar, indicada para trabalhadores expostos a poeiras, gases, vapores e outros agentes que afetam o sistema respiratório.'
      },
      {
        icon: 'ri-eye-line',
        title: 'Acuidade Visual',
        description: 'Avaliação da capacidade visual, essencial para funções que exigem precisão visual, uso de telas ou exposição a agentes que possam comprometer a visão.'
      },
      {
        icon: 'ri-test-tube-line',
        title: 'Exames Laboratoriais',
        description: 'Hemograma, Sumário de Urina e outros exames laboratoriais definidos no PCMSO conforme os riscos ocupacionais identificados no PGR de cada empresa.'
      },
      {
        icon: 'ri-file-shield-2-line',
        title: 'Definidos pelo PCMSO e PGR',
        description: 'Os exames complementares são individualizados para cada empresa e função, com base nos riscos ocupacionais mapeados no PGR e nas diretrizes do PCMSO.'
      },
      {
        icon: 'ri-shield-check-line',
        title: 'Conformidade Legal',
        description: 'ASOs sem as informações dos Exames Complementares geram irregularidades em fiscalizações. Garantimos que todos os exames estejam corretamente registrados e documentados.'
      }
    ],
    benefits: [
      { text: 'Monitoramento contínuo da saúde do trabalhador por função e risco' },
      { text: 'Prevenção de agravos e doenças ocupacionais' },
      { text: 'ASOs completos e em conformidade com as exigências legais' },
      { text: 'Proteção contra autuações em fiscalizações do MTE' },
      { text: 'Exames definidos com base no PGR e PCMSO da empresa' },
      { text: 'Redução de afastamentos e passivos trabalhistas' }
    ],
    process: [
      'Análise dos riscos ocupacionais identificados no PGR da empresa',
      'Definição dos exames complementares necessários por função no PCMSO',
      'Agendamento e realização dos exames com os colaboradores',
      'Análise dos resultados pelo médico do trabalho responsável',
      'Emissão do ASO com todos os exames complementares devidamente registrados'
    ],
    faqs: [
      {
        question: 'O que são os Exames Complementares?',
        answer: 'São exames adicionais ao ASO (Atestado de Saúde Ocupacional), solicitados conforme os riscos ocupacionais identificados no PGR e definidos no PCMSO. Incluem audiometria, espirometria, acuidade visual, hemograma, sumário de urina, entre outros, dependendo da função e dos riscos de cada trabalhador.'
      },
      {
        question: 'Todo trabalhador precisa fazer Exames Complementares?',
        answer: 'Depende dos riscos ocupacionais da função. Os exames são definidos no PCMSO com base no PGR da empresa. Trabalhadores expostos a ruído, poeiras, produtos químicos, esforço visual intenso, entre outros riscos, precisam de exames específicos para monitorar sua saúde.'
      },
      {
        question: 'O que acontece se o ASO não tiver os Exames Complementares?',
        answer: 'ASOs sem as informações dos Exames Complementares geram irregularidades em fiscalizações do MTE. Além disso, a empresa fica exposta a autuações, multas e ações trabalhistas por negligência com a saúde do trabalhador.'
      },
      {
        question: 'Com que frequência os Exames Complementares devem ser realizados?',
        answer: 'A periodicidade é definida no PCMSO, conforme o tipo de risco e as normas regulamentadoras aplicáveis. Alguns exames são anuais, outros semestrais ou em periodicidades específicas definidas pelas NRs.'
      },
      {
        question: 'Quem define quais Exames Complementares minha empresa precisa?',
        answer: 'O médico do trabalho responsável pelo PCMSO, com base nos riscos ocupacionais identificados no PGR. A DCare realiza todo esse processo de forma integrada, garantindo que os exames corretos sejam definidos e realizados para cada função.'
      }
    ],
    relatedServices: [
      { title: 'Atestados de Saúde Ocupacional', slug: 'exames-ocupacionais', icon: 'ri-stethoscope-line' },
      { title: 'PCMSO', slug: 'pcmso', icon: 'ri-heart-pulse-line' },
      { title: 'PGR', slug: 'pgr', icon: 'ri-file-shield-2-line' }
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

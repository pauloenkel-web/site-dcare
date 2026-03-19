
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import ServicePageLayout from '../components/ServicePageLayout';

export default function PCMSOPage() {
  const serviceData = {
    title: 'PCMSO',
    subtitle: 'Programa de Controle Médico de Saúde Ocupacional',
    description: 'O PCMSO é o programa que monitora a saúde dos trabalhadores através de exames médicos ocupacionais, conforme a NR-07. A DCARE coordena todo o programa, garantindo a saúde dos seus colaboradores e a conformidade da sua empresa.',
    heroImage: 'https://readdy.ai/api/search-image?query=occupational-health-doctor-performing-medical-examination-on-worker-in-modern-clinical-setting-with-medical-equipment-stethoscope-blood-pressure-monitor-clean-white-and-teal-medical-office-professional-healthcare-consultation-preventive-medicine&width=1920&height=800&seq=pcmso-hero-001&orientation=landscape',
    features: [
      {
        icon: 'ri-stethoscope-line',
        title: 'Coordenação Médica',
        description: 'Médico do Trabalho responsável pela coordenação e execução de todo o programa de saúde ocupacional.'
      },
      {
        icon: 'ri-calendar-schedule-line',
        title: 'Cronograma de Exames',
        description: 'Planejamento completo dos exames médicos de acordo com os riscos e funções de cada colaborador.'
      },
      {
        icon: 'ri-file-medical-line',
        title: 'ASO - Atestado de Saúde',
        description: 'Emissão de todos os Atestados de Saúde Ocupacional: admissional, periódico, retorno, mudança de função e demissional.'
      },
      {
        icon: 'ri-heart-pulse-line',
        title: 'Exames Complementares',
        description: 'Solicitação e acompanhamento de exames complementares conforme os riscos ocupacionais identificados.'
      },
      {
        icon: 'ri-line-chart-line',
        title: 'Relatório Anual',
        description: 'Elaboração do relatório anual com análise estatística dos resultados dos exames realizados.'
      },
      {
        icon: 'ri-first-aid-kit-line',
        title: 'Primeiros Socorros',
        description: 'Orientações sobre procedimentos de primeiros socorros e equipamentos necessários na empresa.'
      }
    ],
    benefits: [
      { text: 'Monitoramento contínuo da saúde dos colaboradores' },
      { text: 'Detecção precoce de doenças ocupacionais' },
      { text: 'Conformidade com a NR-07 e legislação trabalhista' },
      { text: 'Redução de afastamentos e absenteísmo' },
      { text: 'Proteção jurídica em casos de processos trabalhistas' },
      { text: 'Integração completa com o eSocial' }
    ],
    process: [
      'Análise dos riscos ocupacionais identificados no PGR',
      'Definição dos exames necessários para cada função',
      'Elaboração do cronograma anual de exames',
      'Realização dos exames e emissão dos ASOs',
      'Acompanhamento médico e relatórios periódicos'
    ],
    faqs: [
      {
        question: 'Quais exames são obrigatórios no PCMSO?',
        answer: 'Os exames obrigatórios são: admissional (antes de iniciar), periódico (durante o contrato), retorno ao trabalho (após afastamento), mudança de função e demissional. Os exames complementares dependem dos riscos de cada função.'
      },
      {
        question: 'Qual a validade do ASO?',
        answer: 'A validade do ASO varia conforme o tipo de exame e os riscos da função. Geralmente, o exame periódico deve ser realizado anualmente, dependendo da idade do trabalhador e dos riscos ocupacionais.'
      },
      {
        question: 'Empresa com poucos funcionários precisa de PCMSO?',
        answer: 'Sim, toda empresa com funcionários registrados precisa ter o PCMSO, independente do número de colaboradores. A complexidade do programa varia conforme os riscos e o porte da empresa.'
      },
      {
        question: 'O que acontece se o exame detectar problema de saúde?',
        answer: 'O médico coordenador avaliará o caso e poderá solicitar exames complementares, encaminhar para tratamento, ou recomendar mudança de função se houver relação com o trabalho. Tudo é documentado e acompanhado.'
      }
    ],
    relatedServices: [
      { title: 'Exames Ocupacionais', slug: 'exames-ocupacionais', icon: 'ri-test-tube-line' },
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

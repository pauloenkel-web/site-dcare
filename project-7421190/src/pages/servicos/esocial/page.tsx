import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import ServicePageLayout from '../components/ServicePageLayout';

export default function ESocialPage() {
  const serviceData = {
    title: 'Gestão do eSocial',
    subtitle: 'Envio Correto dos Eventos de SST',
    description: 'Gerenciamos o envio de todos os eventos de Saúde e Segurança do Trabalho ao eSocial, garantindo conformidade com os prazos e evitando multas. Deixe a burocracia digital com quem entende.',
    heroImage: 'https://readdy.ai/api/search-image?query=professional-accountant-working-on-computer-with-digital-government-compliance-system-showing-data-submission-interface-modern-office-environment-clean-corporate-setting-teal-and-white-color-scheme-digital-documentation&width=1920&height=800&seq=esocial-hero-001&orientation=landscape',
    features: [
      {
        icon: 'ri-file-chart-line',
        title: 'S-2220 - ASOs e Exames Complementares',
        description: 'Monitoramento da Saúde do Trabalhador com todos os exames ocupacionais realizados.'
      },
      {
        icon: 'ri-file-shield-line',
        title: 'S-2240 - Programas PGR, PCMSO e LTCAT',
        description: 'Envio dos programas realizados no cadastro de todos os colaboradores da empresa, no eSocial.'
      },
      {
        icon: 'ri-calendar-todo-line',
        title: 'Controle de Prazos',
        description: 'Monitoramento contínuo dos prazos de envio para evitar multas e penalidades.'
      },
      {
        icon: 'ri-customer-service-2-line',
        title: 'Suporte Especializado',
        description: 'Equipe dedicada para esclarecer dúvidas e resolver problemas com o eSocial.'
      }
    ],
    benefits: [
      { text: 'Envio correto e dentro dos prazos legais' },
      { text: 'Evita multas que podem chegar a R$ 200.000' },
      { text: 'Relatórios de acompanhamento dos envios' },
      { text: 'Tranquilidade para focar no seu negócio' }
    ],
    process: [
      'Diagnóstico da situação atual dos eventos SST',
      'Monitoramento contínuo dos prazos e envios',
      'Relatórios periódicos e suporte dedicado'
    ],
    faqs: [
      {
        question: 'Quais são os eventos de SST do eSocial?',
        answer: 'Os principais eventos são: S-2220 (Monitoramento da Saúde do Trabalhador — ASOs e Exames Complementares) e S-2240 (Programas PGR, PCMSO e LTCAT — condições ambientais e de saúde dos colaboradores).'
      },
      {
        question: 'Qual o prazo para envio dos eventos?',
        answer: 'O S-2220 (ASO) deve ser enviado até o dia 15 do mês seguinte ao exame. O S-2240 deve refletir as condições atuais de trabalho e ser atualizado sempre que houver mudanças nos programas.'
      },
      {
        question: 'Quais as multas por não enviar os eventos?',
        answer: 'As multas variam conforme o evento e a gravidade. Irregularidades nos envios ao eSocial podem resultar em multas de até R$ 200.000, além de autuações trabalhistas e previdenciárias.'
      },
      {
        question: 'Minha empresa já tem pendências no eSocial. Vocês ajudam?',
        answer: 'Sim, fazemos um diagnóstico completo das pendências e trabalhamos na regularização de todos os eventos em atraso ou com inconsistências, minimizando riscos de autuação.'
      }
    ],
    relatedServices: [
      { title: 'PGR', slug: 'pgr', icon: 'ri-shield-check-line' },
      { title: 'PCMSO', slug: 'pcmso', icon: 'ri-heart-pulse-line' },
      { title: 'PPP', slug: 'ppp', icon: 'ri-profile-line' }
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

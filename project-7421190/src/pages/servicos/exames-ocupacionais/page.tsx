import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import ServicePageLayout from '../components/ServicePageLayout';

export default function ExamesOcupacionaisPage() {
  const serviceData = {
    title: 'Atestados de Saúde Ocupacional',
    subtitle: 'Admissional, Periódico, Retorno, Mudança de Risco e Demissional',
    description: 'Realizamos todos os ASOs obrigatórios com agilidade e qualidade. Nossa rede de clínicas parceiras garante atendimento rápido e laudos precisos para manter sua empresa em conformidade.',
    heroImage: 'https://readdy.ai/api/search-image?query=medical-professional-conducting-occupational-health-examination-blood-test-hearing-test-vision-test-in-modern-clinical-laboratory-with-medical-equipment-clean-white-and-teal-healthcare-environment-professional-medical-checkup&width=1920&height=800&seq=exames-hero-001&orientation=landscape',
    features: [
      {
        icon: 'ri-user-add-line',
        title: 'ASO Admissional',
        description: 'Avaliação completa antes da contratação para verificar a aptidão do candidato para a função pretendida. O ASO admissional é obrigatório antes do início das atividades.'
      },
      {
        icon: 'ri-calendar-2-line',
        title: 'ASO Periódico',
        description: 'Monitoramento regular da saúde dos colaboradores durante o vínculo empregatício. O ASO periódico é realizado conforme os prazos definidos no PCMSO.'
      },
      {
        icon: 'ri-arrow-go-back-line',
        title: 'ASO de Retorno ao Trabalho',
        description: 'ASO obrigatório após afastamento por doença ou acidente superior a 30 dias, garantindo que o colaborador está apto para retornar às atividades.'
      },
      {
        icon: 'ri-exchange-line',
        title: 'ASO de Mudança de Risco',
        description: 'ASO necessário quando o colaborador muda para função com riscos diferentes, assegurando aptidão para as novas condições de trabalho.'
      },
      {
        icon: 'ri-user-unfollow-line',
        title: 'ASO Demissional',
        description: 'ASO final para documentar as condições de saúde do colaborador no momento do desligamento da empresa.'
      },
      {
        icon: 'ri-test-tube-line',
        title: 'Exames Complementares',
        description: 'Audiometria, acuidade visual, espirometria, ECG, EEG e exames laboratoriais conforme os riscos definidos no PCMSO.'
      }
    ],
    benefits: [
      { text: 'Agendamento rápido em nossa rede de clínicas parceiras' },
      { text: 'Laudos entregues em até 24 horas' },
      { text: 'ASO digital integrado ao eSocial' },
      { text: 'Atendimento em diversas localidades' },
      { text: 'Preços competitivos para empresas' },
      { text: 'Controle completo dos vencimentos' }
    ],
    process: [
      'Solicitação do ASO via sistema ou WhatsApp',
      'Agendamento na clínica mais próxima do colaborador',
      'Realização do ASO com médico do trabalho',
      'Emissão do ASO e envio digital',
      'Integração automática com o eSocial'
    ],
    faqs: [
      {
        question: 'Quanto tempo demora para receber o ASO?',
        answer: 'Na maioria dos casos, o ASO é emitido no mesmo dia da avaliação. Para casos que necessitam de complementares laboratoriais, o prazo pode ser de 24 a 48 horas.'
      },
      {
        question: 'O ASO demissional é sempre obrigatório?',
        answer: 'O ASO demissional é obrigatório, mas pode ser dispensado se o último ASO periódico foi realizado há menos de 135 dias (para empresas de grau de risco 1 e 2) ou 90 dias (grau de risco 3 e 4).'
      },
      {
        question: 'Quais exames complementares são necessários?',
        answer: 'Os exames complementares dependem dos riscos da função. Podem incluir audiometria (ruído), espirometria (poeiras), acuidade visual, ECG, EEG, exames laboratoriais, entre outros definidos no PCMSO.'
      },
      {
        question: 'Quando é necessário o ASO de mudança de risco?',
        answer: 'O ASO de mudança de risco é necessário sempre que o colaborador for transferido para uma função que apresente riscos ocupacionais diferentes dos da função anterior, garantindo que ele está apto para as novas condições de trabalho.'
      },
      {
        question: 'Vocês atendem em outras cidades?',
        answer: 'Sim, temos uma ampla rede de clínicas parceiras em diversas cidades. Entre em contato para verificar a disponibilidade na sua região.'
      }
    ],
    relatedServices: [
      { title: 'PCMSO', slug: 'pcmso', icon: 'ri-heart-pulse-line' },
      { title: 'Avaliação Psicossocial', slug: 'avaliacao-psicossocial', icon: 'ri-mental-health-line' },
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

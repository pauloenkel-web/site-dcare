
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import ServicePageLayout from '../components/ServicePageLayout';

export default function SaudeMentalPage() {
  const serviceData = {
    title: 'Programas Contínuos de Saúde Mental',
    subtitle: 'Prevenção e Gestão da Saúde Mental no Trabalho',
    description: 'Os Programas Contínuos de Saúde Mental funcionam como a manutenção preventiva da saúde mental da empresa. São programas recorrentes, com método, registros e plano de ação, voltados à organização do trabalho e à prevenção do adoecimento mental, solicitados pela NR-1 como serviços obrigatórios e exigidos para toda e qualquer empresa pelo MTE.',
    heroImage: 'https://readdy.ai/api/search-image?query=mental-health-professional-leading-group-wellness-session-in-bright-modern-corporate-office-employees-engaged-in-mindfulness-activity-supportive-environment-teal-white-tones-occupational-health-wellbeing-program&width=1920&height=800&seq=saude-mental-hero-001&orientation=landscape',
    features: [
      {
        icon: 'ri-calendar-check-line',
        title: 'Programas Recorrentes',
        description: 'Ações contínuas e periódicas, não pontuais, garantindo que a saúde mental seja monitorada e cuidada de forma sistemática ao longo do ano.'
      },
      {
        icon: 'ri-file-list-3-line',
        title: 'Método, Registros e Plano de Ação',
        description: 'Cada programa é estruturado com metodologia definida, registros documentados e plano de ação com metas, prazos e responsáveis — atendendo às exigências legais.'
      },
      {
        icon: 'ri-organization-chart',
        title: 'Foco na Organização do Trabalho',
        description: 'Atuação direta nos fatores organizacionais que causam adoecimento mental: sobrecarga, pressão, falta de autonomia, conflitos e clima organizacional.'
      },
      {
        icon: 'ri-shield-check-line',
        title: 'Conformidade com NR-1 e MTE',
        description: 'Atende às exigências da NR-1 atualizada e do Ministério do Trabalho e Emprego, que tornou os programas de saúde mental obrigatórios para todas as empresas.'
      },
      {
        icon: 'ri-heart-pulse-line',
        title: 'Prevenção do Adoecimento Mental',
        description: 'Identificação precoce de sinais de adoecimento e implementação de ações preventivas antes que os problemas se agravem, reduzindo afastamentos e custos.'
      },
      {
        icon: 'ri-team-line',
        title: 'Integração com PCMSO e DRPS',
        description: 'Os programas são integrados ao PCMSO e ao DRPS da empresa, garantindo uma gestão completa e coerente da saúde mental no ambiente de trabalho.'
      }
    ],
    benefits: [
      { text: 'Cumprimento das obrigações legais da NR-1 e do MTE' },
      { text: 'Redução de afastamentos por transtornos mentais e emocionais' },
      { text: 'Melhora do clima organizacional e da produtividade' },
      { text: 'Proteção jurídica contra ações por adoecimento mental relacionado ao trabalho' },
      { text: 'Programas documentados com registros e planos de ação válidos legalmente' },
      { text: 'Integração completa com PCMSO e DRPS da empresa' }
    ],
    process: [
      'Diagnóstico inicial da saúde mental na empresa com base no DRPS',
      'Elaboração do programa com metodologia, cronograma e plano de ação',
      'Implementação das ações: rodas de conversa, capacitações, acompanhamentos',
      'Registro contínuo das atividades e monitoramento dos indicadores',
      'Revisão periódica do programa e atualização do plano de ação'
    ],
    faqs: [
      {
        question: 'Os Programas Contínuos de Saúde Mental são obrigatórios?',
        answer: 'Sim. A NR-1 atualizada e o Ministério do Trabalho e Emprego (MTE) exigem que toda e qualquer empresa implemente programas contínuos voltados à saúde mental dos trabalhadores. Não se trata de uma recomendação, mas de uma obrigação legal.'
      },
      {
        question: 'Qual a diferença entre um programa contínuo e uma ação pontual de saúde mental?',
        answer: 'Ações pontuais, como palestras isoladas, não atendem às exigências legais. Os programas contínuos são recorrentes, possuem método definido, registros documentados e plano de ação — o que comprova o compromisso da empresa com a saúde mental de forma sistemática.'
      },
      {
        question: 'Como esses programas se integram ao PCMSO e ao DRPS?',
        answer: 'Os Programas Contínuos de Saúde Mental são alimentados pelos dados do DRPS (riscos identificados) e integrados ao PCMSO (programa médico), formando um sistema completo de gestão da saúde mental no trabalho.'
      },
      {
        question: 'Quais atividades fazem parte dos programas?',
        answer: 'Os programas podem incluir rodas de conversa, capacitações para lideranças, acompanhamento psicológico, monitoramento de indicadores de saúde mental, ações de conscientização e revisões periódicas do plano de ação.'
      },
      {
        question: 'Quais são os riscos de não ter um programa contínuo de saúde mental?',
        answer: 'Além das autuações e multas do MTE, a empresa fica exposta a ações trabalhistas por adoecimento mental, aumento de afastamentos, queda de produtividade e danos à reputação organizacional.'
      }
    ],
    relatedServices: [
      { title: 'DRPS', slug: 'drps', icon: 'ri-bar-chart-grouped-line' },
      { title: 'Avaliação Psicossocial', slug: 'avaliacao-psicossocial', icon: 'ri-mental-health-line' },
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

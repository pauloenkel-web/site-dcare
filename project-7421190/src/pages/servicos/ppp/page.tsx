
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import ServicePageLayout from '../components/ServicePageLayout';

export default function PPPPage() {
  const serviceData = {
    title: 'PPP',
    subtitle: 'Perfil Profissiográfico Previdenciário',
    description: 'O PPP é o documento que reúne todo o histórico laboral do trabalhador, incluindo exposições a agentes nocivos. A DCARE elabora e mantém o PPP atualizado, garantindo os direitos previdenciários dos seus colaboradores.',
    heroImage: 'https://readdy.ai/api/search-image?query=human-resources-professional-reviewing-employee-documents-and-work-history-records-in-modern-office-with-computer-showing-employee-profile-clean-corporate-environment-teal-and-white-color-scheme-professional-documentation&width=1920&height=800&seq=ppp-hero-001&orientation=landscape',
    features: [
      {
        icon: 'ri-user-settings-line',
        title: 'Dados Administrativos',
        description: 'Registro completo das informações do trabalhador, empresa e vínculos empregatícios.'
      },
      {
        icon: 'ri-briefcase-line',
        title: 'Histórico de Funções',
        description: 'Detalhamento de todas as funções exercidas, setores e períodos de trabalho.'
      },
      {
        icon: 'ri-alert-line',
        title: 'Exposições a Riscos',
        description: 'Registro das exposições a agentes nocivos físicos, químicos e biológicos ao longo do tempo.'
      },
      {
        icon: 'ri-file-list-2-line',
        title: 'Resultados de Exames',
        description: 'Histórico dos exames médicos ocupacionais realizados durante o vínculo.'
      },
      {
        icon: 'ri-shield-user-line',
        title: 'EPIs Utilizados',
        description: 'Registro dos Equipamentos de Proteção Individual fornecidos e sua eficácia.'
      },
      {
        icon: 'ri-government-line',
        title: 'Integração eSocial',
        description: 'Envio automático das informações do PPP através dos eventos do eSocial.'
      }
    ],
    benefits: [
      { text: 'Garantia dos direitos previdenciários dos trabalhadores' },
      { text: 'Comprovação de tempo especial para aposentadoria' },
      { text: 'Proteção jurídica em processos trabalhistas' },
      { text: 'Conformidade com as exigências do INSS' },
      { text: 'Histórico completo para fiscalizações' },
      { text: 'Atualização automática via eSocial' }
    ],
    process: [
      'Levantamento do histórico laboral do trabalhador',
      'Análise das exposições a agentes nocivos (LTCAT)',
      'Compilação dos dados administrativos e médicos',
      'Elaboração do PPP conforme modelo oficial',
      'Atualização contínua e envio ao eSocial'
    ],
    faqs: [
      {
        question: 'Quando a empresa deve fornecer o PPP?',
        answer: 'O PPP deve ser fornecido ao trabalhador no momento da rescisão do contrato de trabalho, ou sempre que solicitado pelo empregado ou pelo INSS. A empresa deve manter o documento atualizado durante todo o vínculo.'
      },
      {
        question: 'O PPP substitui o LTCAT?',
        answer: 'Não, o PPP não substitui o LTCAT. O PPP é um documento individual do trabalhador que utiliza as informações do LTCAT. Ambos são obrigatórios e complementares.'
      },
      {
        question: 'Quem deve assinar o PPP?',
        answer: 'O PPP deve ser assinado pelo representante legal da empresa e pelo responsável pelos registros ambientais (Médico do Trabalho ou Engenheiro de Segurança).'
      },
      {
        question: 'O que acontece se o PPP estiver incorreto?',
        answer: 'Um PPP incorreto pode prejudicar o trabalhador na obtenção de aposentadoria especial e gerar passivos trabalhistas e previdenciários para a empresa, incluindo multas e ações judiciais.'
      }
    ],
    relatedServices: [
      { title: 'LTCAT', slug: 'ltcat', icon: 'ri-file-text-line' },
      { title: 'Gestão do eSocial', slug: 'esocial', icon: 'ri-government-line' },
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


import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import ServicePageLayout from '../components/ServicePageLayout';

export default function DRPSPage() {
  const serviceData = {
    title: 'DRPS',
    subtitle: 'Diagnóstico de Riscos Psicossociais',
    description: 'É o documento técnico que identifica, avalia e controla os riscos psicossociais presentes no ambiente de trabalho, em atendimento à nova NR-1 e integrado ao PGR. Ele comprova o mapeamento e avaliação dos riscos ligados à organização do trabalho e à saúde mental dos trabalhadores.',
    heroImage: 'https://readdy.ai/api/search-image?query=occupational-psychologist-analyzing-workplace-psychosocial-risk-factors-with-charts-and-documents-in-modern-corporate-office-professional-health-assessment-teal-white-tones-clean-organized-environment-mental-health-at-work&width=1920&height=800&seq=drps-hero-001&orientation=landscape',
    features: [
      {
        icon: 'ri-search-eye-line',
        title: 'Identificação dos Riscos Psicossociais',
        description: 'Mapeamento completo dos fatores psicossociais presentes no ambiente de trabalho, como sobrecarga, pressão, assédio, falta de autonomia e conflitos interpessoais.'
      },
      {
        icon: 'ri-bar-chart-grouped-line',
        title: 'Avaliação e Mensuração',
        description: 'Aplicação de instrumentos validados para mensurar a intensidade e frequência dos riscos psicossociais identificados em cada setor e função da empresa.'
      },
      {
        icon: 'ri-shield-check-line',
        title: 'Integração ao PGR',
        description: 'O DRPS é integrado ao Programa de Gerenciamento de Riscos (PGR), garantindo que os riscos psicossociais sejam tratados com a mesma seriedade dos riscos físicos e químicos.'
      },
      {
        icon: 'ri-file-list-3-line',
        title: 'Documento Técnico Completo',
        description: 'Elaboração do documento técnico com metodologia, resultados, análise crítica e plano de ação, assinado por profissional habilitado.'
      },
      {
        icon: 'ri-mental-health-line',
        title: 'Conformidade com a Nova NR-1',
        description: 'Atende às exigências da atualização da NR-1 que passou a incluir os riscos psicossociais como obrigação legal para todas as empresas.'
      },
      {
        icon: 'ri-task-line',
        title: 'Plano de Ação e Controle',
        description: 'Definição de medidas preventivas e corretivas para controle dos riscos identificados, com prazos e responsáveis definidos.'
      }
    ],
    benefits: [
      { text: 'Conformidade com a nova NR-1 e exigências do MTE' },
      { text: 'Comprovação do mapeamento e avaliação dos riscos psicossociais' },
      { text: 'Integração completa ao PGR da empresa' },
      { text: 'Proteção jurídica contra autuações e passivos trabalhistas' },
      { text: 'Base técnica para programas contínuos de saúde mental' },
      { text: 'Documento assinado por profissional habilitado com validade legal' }
    ],
    process: [
      'Reunião de alinhamento e levantamento do perfil da empresa',
      'Aplicação de instrumentos de diagnóstico com os colaboradores',
      'Análise dos dados e identificação dos riscos psicossociais por setor',
      'Elaboração do documento técnico com resultados e análise crítica',
      'Definição do plano de ação e integração ao PGR da empresa'
    ],
    faqs: [
      {
        question: 'O DRPS é obrigatório para todas as empresas?',
        answer: 'Sim. Com a atualização da NR-1, todas as empresas, independentemente do porte ou setor, são obrigadas a identificar, avaliar e controlar os riscos psicossociais. O DRPS é o documento que comprova o cumprimento dessa obrigação.'
      },
      {
        question: 'Qual a diferença entre o DRPS e a Avaliação Psicossocial?',
        answer: 'O DRPS é um documento técnico organizacional que mapeia os riscos psicossociais do ambiente de trabalho como um todo, integrado ao PGR. Já a Avaliação Psicossocial é realizada individualmente com cada colaborador, por psicólogo, para avaliar a saúde mental de cada trabalhador. Ambos são complementares e obrigatórios.'
      },
      {
        question: 'O DRPS substitui o PGR?',
        answer: 'Não. O DRPS é integrado ao PGR, ampliando-o para incluir os riscos psicossociais. Ele não substitui o PGR, mas é parte obrigatória dele a partir das novas exigências da NR-1.'
      },
      {
        question: 'Com que frequência o DRPS precisa ser atualizado?',
        answer: 'O DRPS deve ser revisado sempre que houver mudanças significativas na organização do trabalho, nos processos produtivos ou no quadro de colaboradores, e periodicamente conforme definido no próprio PGR da empresa.'
      },
      {
        question: 'Quais são as consequências de não ter o DRPS?',
        answer: 'A ausência do DRPS pode resultar em autuações do MTE, multas, e aumento do passivo trabalhista em casos de adoecimento mental relacionado ao trabalho. Além disso, a empresa fica exposta a ações judiciais por negligência com a saúde mental dos trabalhadores.'
      }
    ],
    relatedServices: [
      { title: 'PGR', slug: 'pgr', icon: 'ri-file-shield-2-line' },
      { title: 'Avaliação Psicossocial', slug: 'avaliacao-psicossocial', icon: 'ri-mental-health-line' },
      { title: 'Saúde Mental', slug: 'saude-mental', icon: 'ri-heart-pulse-line' }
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

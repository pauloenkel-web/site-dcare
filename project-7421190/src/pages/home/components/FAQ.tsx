import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Minha empresa é obrigada a ter esses documentos?',
      answer: 'Sim. Todas as empresas que possuem funcionários registrados são obrigadas a cumprir as Normas Regulamentadoras (NRs) do Ministério do Trabalho. O PGR, o PCMSO e o LTCAT são obrigatórios independentemente do porte da empresa. A falta desses documentos pode resultar em multas pesadas, interdições e processos trabalhistas.'
    },
    {
      question: 'O que é o LTCAT e quando minha empresa precisa dele?',
      answer: 'O LTCAT (Laudo Técnico das Condições Ambientais do Trabalho) é um documento obrigatório para todas as empresas com funcionários registrados, independentemente do porte. Ele avalia as condições ambientais do trabalho e identifica a exposição a agentes nocivos (físicos, químicos e biológicos) que podem gerar direito à aposentadoria especial. Sem o LTCAT atualizado, a empresa fica sujeita a multas e complicações no eSocial.'
    },
    {
      question: 'Qual o porte de empresa que vocês atendem?',
      answer: 'Atendemos empresas de todos os portes, desde microempresas com poucos funcionários até grandes indústrias. Nossos serviços são personalizados de acordo com o tamanho, segmento e necessidades específicas de cada cliente, sempre garantindo conformidade legal e proteção adequada.'
    },
    {
      question: 'Como funciona a contratação dos serviços?',
      answer: 'O processo é simples: primeiro fazemos um diagnóstico gratuito da sua empresa para identificar todas as necessidades. Depois apresentamos uma proposta personalizada com os serviços necessários. Após a contratação, cuidamos de toda a documentação, exames e acompanhamento contínuo. Você não precisa se preocupar com nada.'
    },
    {
      question: 'Quanto tempo leva para regularizar minha empresa?',
      answer: 'O prazo varia conforme a complexidade e o porte da empresa, mas geralmente conseguimos regularizar toda a documentação em 15 a 30 dias. Em casos urgentes, podemos priorizar o atendimento. O importante é começar o quanto antes para evitar riscos de fiscalização.'
    },
    {
      question: 'Vocês fazem o acompanhamento após a entrega dos documentos?',
      answer: 'Sim! Esse é um dos nossos principais diferenciais. Não entregamos apenas documentos e desaparecemos. Oferecemos acompanhamento contínuo, atualizações periódicas, suporte técnico e orientação preventiva para manter sua empresa sempre em conformidade e protegida.'
    },
    {
      question: 'O que acontece se minha empresa for fiscalizada sem estar em dia?',
      answer: 'As consequências podem ser graves: multas que variam de R$ 1.000 a mais de R$ 200.000 (dependendo da infração e do número de trabalhadores), interdição das atividades, embargo de obras, processos trabalhistas e até responsabilização criminal em casos de acidentes. A prevenção é sempre mais barata e segura.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ficou com alguma dúvida?
          </h2>
          <p className="text-lg text-gray-600">
            Respondemos as perguntas mais frequentes sobre nossos serviços
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <h4 className="text-lg font-bold text-gray-900 pr-4">{faq.question}</h4>
                <i className={`ri-arrow-${openIndex === index ? 'up' : 'down'}-s-line text-2xl text-secondary-600 flex-shrink-0`}></i>
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-sm text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Não encontrou a resposta que procurava?</p>
          <a 
            href="https://wa.me/5511972553856"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-secondary-500 text-white px-8 py-3 rounded-lg text-base font-semibold hover:bg-secondary-600 transition-colors whitespace-nowrap cursor-pointer inline-block"
          >
            Fale com um especialista
          </a>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'Carlos Eduardo Silva',
      role: 'Diretor de RH',
      company: 'Transportadora Rápido Sul',
      image: 'https://readdy.ai/api/search-image?query=professional-brazilian-male-executive-in-business-suit-smiling-confident-corporate-headshot-modern-office-background-natural-lighting-friendly-approachable-business-professional&width=200&height=200&seq=testimonial-001&orientation=squarish',
      text: 'A DCARE transformou nossa gestão de SST. Antes vivíamos apagando incêndios e preocupados com fiscalizações. Hoje temos tranquilidade total, tudo organizado e em dia. O atendimento é próximo e sempre que precisamos, eles estão disponíveis.',
      rating: 5
    },
    {
      name: 'Mariana Costa',
      role: 'Gerente Administrativa',
      company: 'Clínica Vida Plena',
      image: 'https://readdy.ai/api/search-image?query=professional-brazilian-female-executive-business-woman-smiling-confident-corporate-headshot-modern-office-background-natural-lighting-friendly-healthcare-professional&width=200&height=200&seq=testimonial-002&orientation=squarish',
      text: 'Excelente parceria! A equipe da DCARE é extremamente técnica e ao mesmo tempo didática. Eles explicam tudo de forma clara e nos orientam preventivamente. Desde que contratamos, nunca mais tivemos problemas com documentação ou prazos.',
      rating: 5
    },
    {
      name: 'Roberto Mendes',
      role: 'Proprietário',
      company: 'Construtora Alicerce',
      image: 'https://readdy.ai/api/search-image?query=professional-brazilian-male-business-owner-construction-industry-smiling-confident-corporate-headshot-modern-office-natural-lighting-experienced-entrepreneur&width=200&height=200&seq=testimonial-003&orientation=squarish',
      text: 'Trabalho com construção há 15 anos e sei o quanto SST é crítico. A DCARE cuida de tudo: laudos, exames, treinamentos, eSocial. O investimento se paga só pela paz de espírito e pela proteção contra multas e processos.',
      rating: 5
    },
    {
      name: 'Juliana Ferreira',
      role: 'Coordenadora de DP',
      company: 'Indústria Metalúrgica Forte',
      image: 'https://readdy.ai/api/search-image?query=professional-brazilian-female-hr-coordinator-business-woman-smiling-confident-corporate-headshot-modern-office-background-natural-lighting-friendly-professional&width=200&height=200&seq=testimonial-004&orientation=squarish',
      text: 'A DCARE simplificou nossa rotina. Antes perdíamos horas tentando entender as NRs e organizar documentos. Agora eles cuidam de tudo e nós focamos no nosso negócio. Recomendo de olhos fechados!',
      rating: 5
    },
    {
      name: 'André Oliveira',
      role: 'Sócio-Diretor',
      company: 'Escritório Oliveira & Associados',
      image: 'https://readdy.ai/api/search-image?query=professional-brazilian-male-lawyer-business-partner-smiling-confident-corporate-headshot-modern-office-background-natural-lighting-experienced-professional&width=200&height=200&seq=testimonial-005&orientation=squarish',
      text: 'Como advogado, sei a importância da conformidade legal. A DCARE nos mantém sempre atualizados e em dia com todas as obrigações. O suporte é rápido e a equipe entende as necessidades de cada empresa.',
      rating: 5
    },
    {
      name: 'Patrícia Santos',
      role: 'Gerente Geral',
      company: 'Rede de Farmácias Saúde Mais',
      image: 'https://readdy.ai/api/search-image?query=professional-brazilian-female-pharmacy-manager-healthcare-professional-smiling-confident-corporate-headshot-modern-office-natural-lighting-friendly-approachable&width=200&height=200&seq=testimonial-006&orientation=squarish',
      text: 'Temos 8 unidades e a DCARE gerencia a saúde ocupacional de todas com excelência. Organização impecável, prazos sempre cumpridos e um custo-benefício que cabe no nosso orçamento. Parceria de confiança!',
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Empresas de diversos segmentos confiam na DCARE para cuidar da saúde e segurança de seus colaboradores
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 rounded-full overflow-hidden shadow-lg">
                  <img 
                    src={testimonials[activeIndex].image}
                    alt={testimonials[activeIndex].name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-4">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-2xl text-yellow-400"></i>
                  ))}
                </div>

                <p className="text-lg text-gray-700 leading-relaxed mb-6 italic">
                  "{testimonials[activeIndex].text}"
                </p>

                <div>
                  <p className="text-xl font-bold text-gray-900">
                    {testimonials[activeIndex].name}
                  </p>
                  <p className="text-base text-primary-600 font-semibold">
                    {testimonials[activeIndex].role}
                  </p>
                  <p className="text-sm text-gray-600">
                    {testimonials[activeIndex].company}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-white rounded-full p-3 shadow-lg hover:bg-primary-50 transition-colors cursor-pointer group"
            aria-label="Depoimento anterior"
          >
            <i className="ri-arrow-left-s-line text-2xl text-gray-700 group-hover:text-primary-600"></i>
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-white rounded-full p-3 shadow-lg hover:bg-primary-50 transition-colors cursor-pointer group"
            aria-label="Próximo depoimento"
          >
            <i className="ri-arrow-right-s-line text-2xl text-gray-700 group-hover:text-primary-600"></i>
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                  index === activeIndex 
                    ? 'bg-primary-500 w-8' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Ir para depoimento ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mx-auto mb-4">
              <i className="ri-star-fill text-3xl text-primary-600"></i>
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2">4.9/5</div>
            <div className="text-base text-gray-600">Avaliação média</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-center w-16 h-16 bg-secondary-100 rounded-full mx-auto mb-4">
              <i className="ri-shield-check-line text-3xl text-secondary-600"></i>
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2">100%</div>
            <div className="text-base text-gray-600">Conformidade garantida</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mx-auto mb-4">
              <i className="ri-customer-service-2-line text-3xl text-primary-600"></i>
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2">1h</div>
            <div className="text-base text-gray-600">Tempo médio de resposta</div>
          </div>
        </div>
      </div>
    </section>
  );
}

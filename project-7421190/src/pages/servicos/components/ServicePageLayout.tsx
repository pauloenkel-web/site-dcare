import { Link } from 'react-router-dom';

interface ServiceFeature {
  icon: string;
  title: string;
  description: string;
}

interface ServiceBenefit {
  text: string;
}

interface ServiceFAQ {
  question: string;
  answer: string;
}

interface ServicePageLayoutProps {
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  features: ServiceFeature[];
  benefits: ServiceBenefit[];
  process: string[];
  faqs: ServiceFAQ[];
  relatedServices: { title: string; slug: string; icon: string }[];
  customCTA?: string;
}

export default function ServicePageLayout({
  title,
  subtitle,
  description,
  heroImage,
  features,
  benefits,
  process,
  faqs,
  relatedServices,
  customCTA
}: ServicePageLayoutProps) {
  const scrollToContact = () => {
    window.location.href = '/#contato';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 md:pb-24 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#3a2a1a]/90 via-[#4a3920]/80 to-primary-900/70"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24">
          <Link 
            to="/#servicos" 
            className="inline-flex items-center text-primary-300 hover:text-primary-200 mb-6 transition-colors cursor-pointer"
          >
            <i className="ri-arrow-left-line mr-2"></i>
            Voltar para Serviços
          </Link>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            {title}
          </h1>
          <p className="text-xl md:text-2xl text-primary-300 font-semibold mb-6">
            {subtitle}
          </p>
          <p className="text-lg text-white/90 max-w-3xl leading-relaxed mb-8">
            {description}
          </p>
          
          <a 
            href="https://wa.me/5511972553856"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary-500 text-white px-8 py-4 rounded-lg text-base font-semibold hover:bg-primary-600 transition-all transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer inline-block"
          >
            Solicitar orçamento
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 text-center mb-4">
            O que está incluso
          </h2>
          <p className="text-slate-600 text-center mb-12 max-w-2xl mx-auto">
            Conheça todos os detalhes do nosso serviço de {title}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-slate-100"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <i className={`${feature.icon} text-2xl text-primary-600`}></i>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                Benefícios para sua empresa
              </h2>
              <p className="text-slate-600 mb-8">
                Ao contratar o serviço de {title} com a DCARE, sua empresa garante:
              </p>
              
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className="ri-check-line text-white text-sm"></i>
                    </div>
                    <span className="text-slate-700">{benefit.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Como funciona o processo</h3>
              <div className="space-y-4">
                {process.map((step, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-bold text-sm">{index + 1}</span>
                    </div>
                    <p className="text-white/90 pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 text-center mb-4">
            Dúvidas frequentes sobre {title}
          </h2>
          <p className="text-slate-600 text-center mb-12">
            Tire suas principais dúvidas sobre este serviço
          </p>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details 
                key={index}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden group"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-primary-50 transition-colors">
                  <span className="font-semibold text-slate-800 pr-4">{faq.question}</span>
                  <i className="ri-add-line text-xl text-primary-500 group-open:hidden"></i>
                  <i className="ri-subtract-line text-xl text-primary-500 hidden group-open:block"></i>
                </summary>
                <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 text-center mb-4">
            Serviços relacionados
          </h2>
          <p className="text-slate-600 text-center mb-12">
            Conheça outros serviços que podem complementar sua gestão de SST
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedServices.map((service, index) => (
              <Link 
                key={index}
                to={`/servicos/${service.slug}`}
                className="bg-white rounded-xl p-6 border border-slate-200 hover:border-primary-300 hover:shadow-lg transition-all group cursor-pointer"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-500 transition-colors">
                  <i className={`${service.icon} text-xl text-primary-600 group-hover:text-white transition-colors`}></i>
                </div>
                <h3 className="font-bold text-slate-800 group-hover:text-primary-600 transition-colors">
                  {service.title}
                </h3>
                <span className="text-sm text-primary-500 mt-2 inline-flex items-center">
                  Saiba mais <i className="ri-arrow-right-line ml-1"></i>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-primary-800 via-primary-700 to-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {customCTA || `Precisa de ${title}?`} 
          </h2>
          <p className="text-xl text-primary-200 mb-8">
            Entre em contato com nossos especialistas e receba um orçamento personalizado para sua empresa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://wa.me/5511972553856"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-500 text-white px-8 py-4 rounded-lg text-base font-semibold hover:bg-primary-600 transition-all transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer inline-flex items-center justify-center"
            >
              Fale com um especialista
            </a>
            <a 
              href="https://wa.me/5511972553856"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm text-white border-2 border-white px-8 py-4 rounded-lg text-base font-semibold hover:bg-white/20 transition-all whitespace-nowrap cursor-pointer inline-flex items-center justify-center"
            >
              <i className="ri-whatsapp-line mr-2"></i>
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

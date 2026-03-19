
import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

export default function Blog() {
  const posts = [
    {
      title: 'PGR: O que é e por que sua empresa precisa',
      excerpt: 'Entenda a importância do Programa de Gerenciamento de Riscos e como ele protege sua empresa.',
      date: '15 de Janeiro, 2025',
      category: 'Conformidade Legal',
      image: 'https://readdy.ai/api/search-image?query=workplace-safety-risk-management-professional-analyzing-documents-modern-office-emphasizing-compliance-and-prevention-blue-tones-corporate-style&width=800&height=500&seq=blog-pgr-012&orientation=landscape'
    },
    {
      title: 'PCMSO: Guia completo para gestores',
      excerpt: 'Tudo o que você precisa saber sobre o Programa de Controle Médico de Saúde Ocupacional.',
      date: '10 de Janeiro, 2025',
      category: 'Saúde Ocupacional',
      image: 'https://readdy.ai/api/search-image?query=occupational-health-medical-program-doctor-with-clipboard-healthcare-setting-emphasizing-worker-health-monitoring-blue-tones-professional-atmosphere&width=800&height=500&seq=blog-pcmso-013&orientation=landscape'
    },
    {
      title: 'eSocial SST: Como evitar erros no envio',
      excerpt: 'Dicas práticas para garantir o envio correto dos eventos de Saúde e Segurança do Trabalho.',
      date: '5 de Janeiro, 2025',
      category: 'eSocial',
      image: 'https://readdy.ai/api/search-image?query=digital-compliance-esocial-system-professional-working-on-computer-modern-office-emphasizing-digital-organization-blue-tones-technology-focus&width=800&height=500&seq=blog-esocial-014&orientation=landscape'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Blog DCARE
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conteúdos sobre Saúde e Segurança do Trabalho, conformidade legal e prevenção de riscos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <article key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group">
                <div className="relative h-56 w-full overflow-hidden">
                  <img 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-secondary-500 text-white px-4 py-1 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs text-gray-500 mb-3">{post.date}</p>
                  <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-secondary-500 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <button className="text-secondary-500 font-semibold text-sm hover:text-secondary-600 transition-colors flex items-center gap-2 cursor-pointer">
                    Ler mais
                    <i className="ri-arrow-right-line"></i>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-6">Em breve, mais conteúdos sobre Saúde e Segurança do Trabalho</p>
            <Link 
              to="/"
              className="inline-block bg-secondary-500 text-white px-8 py-3 rounded-lg text-base font-semibold hover:bg-secondary-600 transition-colors whitespace-nowrap"
            >
              Voltar para o início
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

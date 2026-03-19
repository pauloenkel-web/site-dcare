
export default function AboutUs() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="quem-somos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Quem somos
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              A <strong className="text-primary-600">DCARE Saúde</strong> é uma consultoria especializada em <strong>Saúde e Segurança do Trabalho</strong>. Atuamos com soluções completas em SST, oferecendo atendimento próximo, técnico e personalizado.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Nosso foco é <strong className="text-secondary-600">simplificar a burocracia</strong>, garantir <strong className="text-primary-600">conformidade legal</strong> e trazer <strong className="text-secondary-600">tranquilidade ao gestor</strong> por meio da prevenção.
            </p>
            <a 
              href="https://wa.me/5511972553856"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary-500 text-white px-8 py-3 rounded-lg text-base font-semibold hover:bg-secondary-600 transition-colors whitespace-nowrap cursor-pointer inline-block"
            >
              Fale Conosco
            </a>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://readdy.ai/api/search-image?query=friendly-occupational-health-medical-team-doctors-and-nurses-in-white-coats-smiling-in-modern-bright-clinic-reception-area-with-teal-and-white-color-scheme-professional-healthcare-environment-welcoming-atmosphere-emphasizing-trust-and-care&width=800&height=600&seq=about-dcare-health-002&orientation=landscape"
                alt="Equipe DCARE"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

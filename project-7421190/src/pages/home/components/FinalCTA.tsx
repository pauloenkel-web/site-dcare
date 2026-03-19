
export default function FinalCTA() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-secondary-700 via-secondary-800 to-secondary-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-secondary-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-400 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Não espere a fiscalização bater à sua porta
        </h2>
        <p className="text-xl md:text-2xl text-secondary-100 mb-10 leading-relaxed max-w-3xl mx-auto">
          Regularizar sua empresa agora é mais simples, mais barato e muito mais seguro do que lidar com multas depois.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <a 
            href="https://wa.me/5511972553856"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary-500 text-white px-10 py-4 rounded-lg text-lg font-bold hover:bg-primary-600 transition-all transform hover:scale-105 shadow-xl whitespace-nowrap cursor-pointer inline-block"
          >
            Fale com a DCARE agora mesmo
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <i className="ri-shield-check-line text-4xl mb-3 text-primary-400"></i>
            <p className="font-semibold">Proteção contra multas e processos</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <i className="ri-time-line text-4xl mb-3 text-secondary-300"></i>
            <p className="font-semibold">Regularização rápida e eficiente</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <i className="ri-hand-heart-line text-4xl mb-3 text-primary-400"></i>
            <p className="font-semibold">Acompanhamento contínuo garantido</p>
          </div>
        </div>
      </div>
    </section>
  );
}

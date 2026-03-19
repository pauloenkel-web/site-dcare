
export default function RedeCTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary-800 via-primary-700 to-primary-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <i className="ri-hospital-line text-3xl text-primary-300" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Sua empresa merece o melhor atendimento
        </h2>
        <p className="text-xl text-primary-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Fale com um especialista DCARE e descubra como nossa rede credenciada pode simplificar
          a gestão de saúde ocupacional dos seus colaboradores.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/5511972553856"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-primary-500 text-white px-8 py-4 rounded-lg text-base font-semibold hover:bg-primary-600 transition-all transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer"
          >
            <i className="ri-whatsapp-line text-lg" />
            Falar com especialista
          </a>
          <a
            href="https://wa.me/5511972553856"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white border-2 border-white/40 px-8 py-4 rounded-lg text-base font-semibold hover:bg-white/20 transition-all whitespace-nowrap cursor-pointer"
          >
            <i className="ri-calendar-line text-lg" />
            Solicitar orçamento
          </a>
        </div>
      </div>
    </section>
  );
}

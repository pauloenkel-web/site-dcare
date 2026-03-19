export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'url(https://public.readdy.ai/ai/img_res/edited_0579dcf967479501b39742905e11f500_d7f2d03c.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      {/* Overlay escuro para garantir leitura do texto */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75"></div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-28 pb-20 text-center flex flex-col items-center mt-6 lg:mt-10">
        {/* Main Title */}
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-medium text-white mb-6 leading-[1.15] tracking-tight">
          <strong className="font-bold">DCare</strong> Saúde e Segurança do Trabalho
        </h1>

        {/* Subtitle - Italic style like reference */}
        <p className="text-lg md:text-xl lg:text-2xl italic font-medium mb-8 text-white/95 leading-relaxed">
          Mais segurança para sua empresa. Mais tranquilidade para{' '}
          <strong className="font-bold not-italic">você</strong>.
        </p>

        {/* Description text */}
        <div className="max-w-3xl w-full mx-auto mb-10 text-white/85 font-light text-sm md:text-base leading-relaxed">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left mb-4">
            <div className="flex items-start gap-2">
              <i className="ri-shield-check-line text-primary-400 mt-0.5 shrink-0 text-lg"></i>
              <span><strong className="text-white font-medium">Programas SST:</strong> PGR, PCMSO e LTCAT</span>
            </div>
            <div className="flex items-start gap-2">
              <i className="ri-file-text-line text-primary-400 mt-0.5 shrink-0 text-lg"></i>
              <span><strong className="text-white font-medium">ASOs</strong> — Atestados de Saúde Ocupacional</span>
            </div>
            <div className="flex items-start gap-2">
              <i className="ri-graduation-cap-line text-primary-400 mt-0.5 shrink-0 text-lg"></i>
              <span><strong className="text-white font-medium">Treinamentos</strong> das Normas Regulamentadoras</span>
            </div>
            <div className="flex items-start gap-2">
              <i className="ri-file-list-3-line text-primary-400 mt-0.5 shrink-0 text-lg"></i>
              <span><strong className="text-white font-medium">Assessoria mensal</strong> com gestão contratual e envio ao eSocial</span>
            </div>
            <div className="flex items-start gap-2">
              <i className="ri-mental-health-line text-primary-400 mt-0.5 shrink-0 text-lg"></i>
              <span><strong className="text-white font-medium">NR-1:</strong> DRPS, Avaliações Psicossociais e Programas de prevenção à Saúde Mental</span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-row flex-wrap gap-4 justify-center items-center w-full">
          <a
            href="https://wa.me/5511972553856"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary-500 text-white px-6 py-4 rounded-lg text-base font-semibold hover:bg-primary-600 transition-all transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer w-64 inline-flex items-center justify-center"
          >
            Fale com um especialista
          </a>

          <button
            onClick={() => scrollToSection('servicos')}
            className="bg-transparent text-white border-2 border-white/70 px-6 py-4 rounded-lg text-base font-semibold hover:bg-white/10 hover:border-white transition-all whitespace-nowrap cursor-pointer w-64 inline-flex items-center justify-center"
          >
            Conheça nossos serviços
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="mt-8 animate-bounce z-10">
          <i className="ri-arrow-down-line text-white/70 text-3xl"></i>
        </div>
      </div>
    </section>
  );
}
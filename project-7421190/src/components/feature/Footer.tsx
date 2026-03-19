import { Link } from 'react-router-dom';

const quickLinks = [
  { id: 'sobre', label: 'Sobre Nós' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'diferenciais', label: 'Diferenciais' },
  { id: 'depoimentos', label: 'Depoimentos' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contato', label: 'Contato' },
];

const services = [
  { label: 'PGR', link: '/servicos/pgr' },
  { label: 'PCMSO', link: '/servicos/pcmso' },
  { label: 'LTCAT', link: '/servicos/ltcat' },
  { label: 'Atestados de Saúde Ocupacional', link: '/servicos/exames-ocupacionais' },
  { label: 'Avaliações Psicossociais', link: '/servicos/avaliacao-psicossocial' },
  { label: 'PPP', link: '/servicos/ppp' },
  { label: 'Treinamentos das NRs', link: '/servicos/treinamentos' },
  { label: 'Envios ao eSocial', link: '/servicos/esocial' },
  { label: 'Assessoria Ocupacional', link: '/servicos/assessoria-ocupacional' },
  { label: 'DRPS', link: '/' },
  { label: 'Programas contínuos de Saúde Mental', link: '/' },
];

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-secondary-800 via-secondary-900 to-[#1a2e1a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo e descrição */}
          <div className="col-span-1">
            <div className="mb-4">
              <img
                src="https://public.readdy.ai/ai/img_res/1fedce35-f68e-44ee-87e3-0c9a477a161a.png"
                alt="DCARE - Gestão em Saúde e Segurança do Trabalho"
                className="h-20 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              Saúde e Segurança do Trabalho com excelência técnica e atendimento humanizado.
            </p>
          </div>

          {/* Links rápidos */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary-400">Links Rápidos</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-white/80 hover:text-primary-400 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <Link
                  to="/rede-credenciada"
                  className="text-sm text-white/80 hover:text-primary-400 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Rede Credenciada
                </Link>
              </li>
            </ul>
          </div>

          {/* Serviços */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary-400">Serviços</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    to={service.link}
                    className="text-sm text-white/80 hover:text-primary-400 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary-400">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="flex items-center justify-center w-5 h-5">
                  <i className="ri-whatsapp-line text-lg text-primary-400"></i>
                </div>
                <div>
                  <p className="text-sm text-white/80">(11) 97255-3856</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex items-center justify-center w-5 h-5">
                  <i className="ri-mail-line text-lg text-primary-400"></i>
                </div>
                <div>
                  <p className="text-sm text-white/80">dcaresaude.comercial@gmail.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex items-center justify-center w-5 h-5">
                  <i className="ri-map-pin-line text-lg text-primary-400"></i>
                </div>
                <div>
                  <p className="text-sm text-white/80">São Paulo, SP</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex items-center justify-center w-5 h-5">
                  <i className="ri-global-line text-lg text-primary-400"></i>
                </div>
                <div>
                  <p className="text-sm text-white/80">Atendimento digital em todo o Brasil</p>
                </div>
              </li>
            </ul>

            {/* Redes sociais */}
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 bg-white/10 rounded-full hover:bg-primary-500/40 transition-colors cursor-pointer"
              >
                <i className="ri-facebook-fill text-lg"></i>
              </a>
              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 bg-white/10 rounded-full hover:bg-primary-500/40 transition-colors cursor-pointer"
              >
                <i className="ri-instagram-line text-lg"></i>
              </a>
              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 bg-white/10 rounded-full hover:bg-primary-500/40 transition-colors cursor-pointer"
              >
                <i className="ri-linkedin-fill text-lg"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-sm text-white/70">
            © {new Date().getFullYear()} DCARE Saúde e Segurança do Trabalho. Todos os
            direitos reservados. | CNPJ: 53.983.435/0001-60
          </p>
        </div>
      </div>
    </footer>
  );
}

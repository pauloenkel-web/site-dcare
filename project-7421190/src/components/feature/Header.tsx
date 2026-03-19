import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const navItems = [
  { id: 'home', label: 'Home', isAnchor: true },
  { id: 'quem-somos', label: 'Quem Somos', isAnchor: true },
  { id: 'servicos', label: 'Serviços', isAnchor: true },
  { id: 'faq', label: 'FAQs', isAnchor: true },
  { id: 'contato', label: 'Contato', isAnchor: true },
  { id: 'rede-credenciada', label: 'Rede Credenciada', isAnchor: false, href: '/rede-credenciada' },
  { id: 'blog', label: 'Blog', isAnchor: false, href: '/blog' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);

    if (id === 'home') {
      if (location.pathname !== '/') {
        navigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#faf6f0] ${
        isScrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <div className="w-full px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center gap-3 cursor-pointer">
              <img
                src="https://public.readdy.ai/ai/img_res/1fedce35-f68e-44ee-87e3-0c9a477a161a.png"
                alt="DCARE - Gestão em Saúde e Segurança do Trabalho"
                className="h-24 w-auto object-contain"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) =>
              item.isAnchor ? (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-lg font-medium text-[#5a4a3a] hover:text-primary-500 transition-colors cursor-pointer whitespace-nowrap tracking-wide"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.id}
                  to={item.href || '/'}
                  className="text-lg font-medium text-[#5a4a3a] hover:text-primary-500 transition-colors cursor-pointer whitespace-nowrap tracking-wide"
                >
                  {item.label}
                </Link>
              )
            )}
            <a
              href="https://wa.me/5511972553856"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-500 text-white px-7 py-3 rounded-lg text-lg font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap cursor-pointer shadow-sm"
            >
              Fale com um especialista
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#5a4a3a] hover:bg-primary-100 transition-colors cursor-pointer"
          >
            <i
              className={`${
                isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'
              } text-2xl`}
            ></i>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#faf6f0] border-t border-primary-100 shadow-lg">
          <nav className="px-4 py-4 space-y-2">
            {navItems.map((item) =>
              item.isAnchor ? (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-3 text-sm font-medium text-[#5a4a3a] hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.id}
                  to={item.href || '/'}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-left px-4 py-3 text-sm font-medium text-[#5a4a3a] hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  {item.label}
                </Link>
              )
            )}
            <a
              href="https://wa.me/5511972553856"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-primary-500 text-white px-4 py-3 rounded-lg text-sm font-semibold hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              Fale com um especialista
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

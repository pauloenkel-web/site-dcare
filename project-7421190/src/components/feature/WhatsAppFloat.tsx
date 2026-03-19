
const WhatsAppFloat = () => {
  return (
    <a
      href="https://wa.me/5511972553856"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco pelo WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg hover:bg-[#1ebe5b] hover:scale-110 transition-all duration-300 cursor-pointer group"
    >
      <i className="ri-whatsapp-line text-white text-3xl"></i>
      <span className="absolute right-full mr-3 bg-white text-[#333] text-sm font-medium px-3 py-2 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
        Fale conosco
      </span>
    </a>
  );
};

export default WhatsAppFloat;

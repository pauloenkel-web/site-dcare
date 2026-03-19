
interface RedeMapaProps {
  filtroUF: string;
  onSelectUF: (uf: string) => void;
}

const estados = [
  {
    uf: 'RN',
    nome: 'Rio Grande do Norte',
    total: 7,
    x: 72,
    y: 28,
  },
  {
    uf: 'PB',
    nome: 'Paraíba',
    total: 2,
    x: 74,
    y: 35,
  },
  {
    uf: 'PE',
    nome: 'Pernambuco',
    total: 2,
    x: 68,
    y: 40,
  },
  {
    uf: 'SP',
    nome: 'São Paulo',
    total: 11,
    x: 42,
    y: 72,
  },
];

export default function RedeMapa({ filtroUF, onSelectUF }: RedeMapaProps) {
  return (
    <section className="py-16 bg-[#faf6f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3">
            Presença em todo o Brasil
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm">
            Clique em um estado para filtrar as unidades credenciadas naquela região.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Cards dos estados */}
          <div className="grid grid-cols-2 gap-4">
            {estados.map((estado) => {
              const isActive = filtroUF === estado.uf;
              return (
                <button
                  key={estado.uf}
                  onClick={() => onSelectUF(isActive ? 'Todos' : estado.uf)}
                  className={`rounded-xl p-5 text-left border-2 transition-all cursor-pointer shadow-sm hover:shadow-md ${
                    isActive
                      ? 'bg-primary-500 border-primary-500 text-white'
                      : 'bg-white border-slate-200 hover:border-primary-300 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-3xl font-bold font-display ${
                        isActive ? 'text-white' : 'text-primary-500'
                      }`}
                    >
                      {estado.uf}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-primary-100 text-primary-700'
                      }`}
                    >
                      {estado.total} unid.
                    </span>
                  </div>
                  <p
                    className={`text-sm font-medium leading-tight ${
                      isActive ? 'text-white/90' : 'text-slate-600'
                    }`}
                  >
                    {estado.nome}
                  </p>
                  {isActive && (
                    <p className="text-xs text-white/70 mt-1">Clique para remover filtro</p>
                  )}
                </button>
              );
            })}

            {/* Botão ver todos */}
            <button
              onClick={() => onSelectUF('Todos')}
              className={`col-span-2 rounded-xl p-4 text-center border-2 transition-all cursor-pointer text-sm font-semibold ${
                filtroUF === 'Todos'
                  ? 'bg-slate-800 border-slate-800 text-white'
                  : 'bg-white border-slate-200 hover:border-slate-400 text-slate-600'
              }`}
            >
              <i className="ri-map-2-line mr-2" />
              Ver todos os estados
            </button>
          </div>

          {/* Mapa ilustrativo */}
          <div className="relative w-full h-80 rounded-2xl overflow-hidden shadow-lg border border-slate-200">
            <img
              src="https://readdy.ai/api/search-image?query=illustrated%20map%20of%20Brazil%20with%20highlighted%20states%20in%20warm%20golden%20and%20green%20tones%20minimalist%20flat%20design%20clean%20white%20background%20showing%20geographic%20regions%20with%20soft%20shadows%20and%20elegant%20cartographic%20style&width=700&height=500&seq=rede-mapa-br-01&orientation=landscape"
              alt="Mapa do Brasil com estados credenciados"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3a2a1a]/40 via-transparent to-transparent" />

            {/* Marcadores sobre o mapa */}
            {estados.map((estado) => {
              const isActive = filtroUF === estado.uf || filtroUF === 'Todos';
              return (
                <button
                  key={estado.uf}
                  onClick={() => onSelectUF(filtroUF === estado.uf ? 'Todos' : estado.uf)}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                  style={{ left: `${estado.x}%`, top: `${estado.y}%` }}
                >
                  <div
                    className={`flex flex-col items-center transition-all ${
                      isActive ? 'scale-110' : 'opacity-60 scale-90'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2 border-white text-xs font-bold ${
                        filtroUF === estado.uf
                          ? 'bg-primary-500 text-white'
                          : 'bg-white text-primary-700'
                      }`}
                    >
                      {estado.total}
                    </div>
                    <span className="mt-1 text-[10px] font-bold text-white drop-shadow bg-black/40 px-1 rounded">
                      {estado.uf}
                    </span>
                  </div>
                </button>
              );
            })}

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
              <span className="text-white text-xs font-semibold bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
                22 unidades em 4 estados
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

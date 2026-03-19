
import type { Unidade } from '../page';

interface RedeListagemProps {
  unidades: Unidade[];
}

const estadoOrdem = ['RN', 'PB', 'PE', 'SP'];
const estadoNomes: Record<string, string> = {
  RN: 'Rio Grande do Norte',
  PB: 'Paraíba',
  PE: 'Pernambuco',
  SP: 'São Paulo',
};

export default function RedeListagem({ unidades }: RedeListagemProps) {
  if (unidades.length === 0) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="ri-search-line text-2xl text-slate-400" />
          </div>
          <h3 className="text-xl font-bold text-slate-700 mb-2">Nenhuma unidade encontrada</h3>
          <p className="text-slate-500 text-sm">Tente remover os filtros para ver todas as unidades.</p>
        </div>
      </section>
    );
  }

  const porEstado = estadoOrdem.reduce<Record<string, Unidade[]>>((acc, uf) => {
    const lista = unidades.filter((u) => u.uf === uf);
    if (lista.length > 0) acc[uf] = lista;
    return acc;
  }, {});

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {Object.entries(porEstado).map(([uf, lista]) => (
          <div key={uf} className="mb-14 last:mb-0">
            {/* Cabeçalho do estado */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">{uf}</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800">{estadoNomes[uf]}</h2>
                <p className="text-sm text-slate-500">
                  {lista.length} {lista.length === 1 ? 'unidade credenciada' : 'unidades credenciadas'}
                </p>
              </div>
              <div className="flex-1 h-px bg-slate-100 ml-2" />
            </div>

            {/* Grid de cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {lista.map((unidade, idx) => (
                <div
                  key={`${uf}-${idx}`}
                  className="bg-white border border-slate-200 rounded-xl p-5 hover:border-primary-300 hover:shadow-md transition-all group"
                >
                  {/* Badge tipo */}
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                        unidade.tipo === 'Clínica'
                          ? 'bg-secondary-100 text-secondary-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      <i
                        className={`${
                          unidade.tipo === 'Clínica' ? 'ri-hospital-line' : 'ri-flask-line'
                        } text-xs`}
                      />
                      {unidade.tipo}
                    </span>
                    <div className="w-8 h-8 flex items-center justify-center">
                      <i className="ri-map-pin-2-line text-slate-300 group-hover:text-primary-400 transition-colors text-lg" />
                    </div>
                  </div>

                  {/* Nome */}
                  <h3 className="font-bold text-slate-800 text-sm leading-snug mb-2 group-hover:text-primary-700 transition-colors">
                    {unidade.nome}
                  </h3>

                  {/* Cidade */}
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                    <i className="ri-building-2-line text-xs" />
                    <span>{unidade.cidade} — {uf}</span>
                  </div>

                  {/* Endereço opcional */}
                  {unidade.endereco && (
                    <div className="flex items-start gap-1.5 text-slate-400 text-xs mt-1.5">
                      <i className="ri-road-map-line text-xs mt-0.5 flex-shrink-0" />
                      <span>{unidade.endereco}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

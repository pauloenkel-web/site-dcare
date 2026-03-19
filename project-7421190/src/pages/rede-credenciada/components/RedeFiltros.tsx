
import type { TipoUnidade } from '../page';

interface RedeFiltrosProps {
  filtroTipo: TipoUnidade | 'Todos';
  filtroUF: string;
  onChangeTipo: (tipo: TipoUnidade | 'Todos') => void;
  onChangeUF: (uf: string) => void;
  total: number;
}

const tipos: (TipoUnidade | 'Todos')[] = ['Todos', 'Clínica', 'Laboratório'];
const ufs = ['Todos', 'RN', 'PB', 'PE', 'SP'];

export default function RedeFiltros({
  filtroTipo,
  filtroUF,
  onChangeTipo,
  onChangeUF,
  total,
}: RedeFiltrosProps) {
  return (
    <section className="py-8 bg-white border-b border-slate-100 sticky top-40 z-30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Filtro por tipo */}
            <div className="flex items-center gap-1 bg-slate-100 rounded-full px-1 py-1">
              {tipos.map((tipo) => (
                <button
                  key={tipo}
                  onClick={() => onChangeTipo(tipo)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    filtroTipo === tipo
                      ? 'bg-primary-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-primary-600'
                  }`}
                >
                  {tipo === 'Todos' ? (
                    <><i className="ri-apps-line mr-1" />Todos</>
                  ) : tipo === 'Clínica' ? (
                    <><i className="ri-hospital-line mr-1" />Clínicas</>
                  ) : (
                    <><i className="ri-flask-line mr-1" />Laboratórios</>
                  )}
                </button>
              ))}
            </div>

            {/* Divisor */}
            <div className="w-px h-6 bg-slate-200 hidden sm:block" />

            {/* Filtro por UF */}
            <div className="flex items-center gap-1 bg-slate-100 rounded-full px-1 py-1">
              {ufs.map((uf) => (
                <button
                  key={uf}
                  onClick={() => onChangeUF(uf)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    filtroUF === uf
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  {uf === 'Todos' ? 'Todos os estados' : uf}
                </button>
              ))}
            </div>
          </div>

          {/* Contador */}
          <div className="flex items-center gap-2 text-sm text-slate-500 whitespace-nowrap">
            <i className="ri-map-pin-line text-primary-500" />
            <span>
              <strong className="text-slate-800">{total}</strong>{' '}
              {total === 1 ? 'unidade encontrada' : 'unidades encontradas'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

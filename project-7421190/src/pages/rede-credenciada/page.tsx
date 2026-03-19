
import { useState } from 'react';
import { Link } from 'react-router-dom';
import RedeHero from './components/RedeHero';
import RedeFiltros from './components/RedeFiltros';
import RedeListagem from './components/RedeListagem';
import RedeMapa from './components/RedeMapa';
import RedeBeneficios from './components/RedeBeneficios';
import RedeCTA from './components/RedeCTA';

export type TipoUnidade = 'Clínica' | 'Laboratório';

export interface Unidade {
  nome: string;
  tipo: TipoUnidade;
  cidade: string;
  estado: string;
  uf: string;
  endereco?: string;
}

export const unidades: Unidade[] = [
  { nome: 'Stella Fernandes', tipo: 'Clínica', cidade: 'Natal / Pau dos Ferros', estado: 'Rio Grande do Norte', uf: 'RN' },
  { nome: 'Multiclinica Diagnose', tipo: 'Clínica', cidade: 'Natal', estado: 'Rio Grande do Norte', uf: 'RN' },
  { nome: 'Clínica Ceará-Mirim', tipo: 'Clínica', cidade: 'Ceará-Mirim', estado: 'Rio Grande do Norte', uf: 'RN' },
  { nome: 'Global Med', tipo: 'Clínica', cidade: 'Natal', estado: 'Rio Grande do Norte', uf: 'RN' },
  { nome: 'S Imagens', tipo: 'Clínica', cidade: 'Natal', estado: 'Rio Grande do Norte', uf: 'RN', endereco: 'Diagnóstico por imagem' },
  { nome: 'Natal Saúde', tipo: 'Clínica', cidade: 'Natal', estado: 'Rio Grande do Norte', uf: 'RN' },
  { nome: 'Laboratório Multianálises', tipo: 'Laboratório', cidade: 'Natal', estado: 'Rio Grande do Norte', uf: 'RN' },
  { nome: 'Dore Medicina', tipo: 'Clínica', cidade: 'João Pessoa', estado: 'Paraíba', uf: 'PB' },
  { nome: 'Ortoclín Saúde e Trabalho', tipo: 'Clínica', cidade: 'Esperança', estado: 'Paraíba', uf: 'PB' },
  { nome: 'Smaranhão', tipo: 'Clínica', cidade: 'Recife', estado: 'Pernambuco', uf: 'PE' },
  { nome: 'Aptmed', tipo: 'Clínica', cidade: 'Recife', estado: 'Pernambuco', uf: 'PE' },
  { nome: 'M&C Médicos Associados', tipo: 'Clínica', cidade: 'Barueri', estado: 'São Paulo', uf: 'SP' },
  { nome: 'Alphacor Saúde e Segurança Ocupacional', tipo: 'Clínica', cidade: 'Barueri', estado: 'São Paulo', uf: 'SP' },
  { nome: 'CMTP', tipo: 'Clínica', cidade: 'Sorocaba', estado: 'São Paulo', uf: 'SP' },
  { nome: 'Megatrab', tipo: 'Clínica', cidade: 'Sorocaba', estado: 'São Paulo', uf: 'SP' },
  { nome: 'Kouros Medicina Diagnóstica', tipo: 'Clínica', cidade: 'São Paulo', estado: 'São Paulo', uf: 'SP', endereco: 'Rua Francisca Miquelina, 232' },
  { nome: 'ELM Saúde e Segurança do Trabalho', tipo: 'Clínica', cidade: 'São Paulo', estado: 'São Paulo', uf: 'SP', endereco: 'Vila Maracanã' },
  { nome: 'Audmed', tipo: 'Clínica', cidade: 'Indaiatuba', estado: 'São Paulo', uf: 'SP' },
  { nome: 'Sebramet', tipo: 'Clínica', cidade: 'Mairiporã', estado: 'São Paulo', uf: 'SP' },
  { nome: 'WS Saúde Ocupacional', tipo: 'Clínica', cidade: 'Atibaia', estado: 'São Paulo', uf: 'SP' },
  { nome: 'Super Seg', tipo: 'Clínica', cidade: 'Campinas', estado: 'São Paulo', uf: 'SP', endereco: 'Av. Ralfo Leite de Barros, 120' },
  { nome: 'Unilab Medicina Diagnóstica', tipo: 'Laboratório', cidade: 'Atibaia', estado: 'São Paulo', uf: 'SP' },
];

export default function RedeCredenciadaPage() {
  const [filtroTipo, setFiltroTipo] = useState<TipoUnidade | 'Todos'>('Todos');
  const [filtroUF, setFiltroUF] = useState<string>('Todos');

  const unidadesFiltradas = unidades.filter((u) => {
    const matchTipo = filtroTipo === 'Todos' || u.tipo === filtroTipo;
    const matchUF = filtroUF === 'Todos' || u.uf === filtroUF;
    return matchTipo && matchUF;
  });

  return (
    <div className="min-h-screen bg-white">
      <RedeHero />
      <RedeMapa filtroUF={filtroUF} onSelectUF={setFiltroUF} />
      <RedeFiltros
        filtroTipo={filtroTipo}
        filtroUF={filtroUF}
        onChangeTipo={setFiltroTipo}
        onChangeUF={setFiltroUF}
        total={unidadesFiltradas.length}
      />
      <RedeListagem unidades={unidadesFiltradas} />
      <RedeBeneficios />
      <RedeCTA />
    </div>
  );
}

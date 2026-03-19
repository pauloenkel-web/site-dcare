
export default function RedeBeneficios() {
  const beneficios = [
    {
      icon: 'ri-shield-check-line',
      titulo: 'Qualidade garantida',
      descricao:
        'Todas as unidades são rigorosamente selecionadas e auditadas para garantir padrão de excelência nos atendimentos.',
    },
    {
      icon: 'ri-map-pin-2-line',
      titulo: 'Cobertura nacional',
      descricao:
        'Presença em 4 estados e 12 cidades, facilitando o acesso dos seus colaboradores independente da localização.',
    },
    {
      icon: 'ri-time-line',
      titulo: 'Agilidade no agendamento',
      descricao:
        'A DCARE coordena os agendamentos diretamente com as clínicas, sem burocracia para sua empresa.',
    },
    {
      icon: 'ri-file-text-line',
      titulo: 'Laudos integrados',
      descricao:
        'Resultados e laudos entregues digitalmente e integrados ao eSocial, com gestão centralizada pela DCARE.',
    },
    {
      icon: 'ri-team-line',
      titulo: 'Equipe especializada',
      descricao:
        'Médicos do trabalho, enfermeiros e técnicos com experiência em saúde ocupacional e segurança do trabalho.',
    },
    {
      icon: 'ri-checkbox-circle-line',
      titulo: 'Conformidade legal',
      descricao:
        'Todos os exames e procedimentos seguem as normas regulamentadoras vigentes, garantindo conformidade total.',
    },
  ];

  return (
    <section className="py-20 bg-[#faf6f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            <i className="ri-star-line" />
            Por que nossa rede?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Benefícios da Rede Credenciada DCARE
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm leading-relaxed">
            Ao contratar a DCARE, sua empresa tem acesso a toda essa rede de parceiros com gestão
            centralizada, sem precisar negociar com cada clínica individualmente.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {beneficios.map((b, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:border-primary-200 transition-all group"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-500 transition-colors">
                <i
                  className={`${b.icon} text-xl text-primary-600 group-hover:text-white transition-colors`}
                />
              </div>
              <h3 className="font-bold text-slate-800 mb-2 text-base">{b.titulo}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{b.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


export default function UrgencyBlock() {
  const risks = [
    {
      icon: 'ri-error-warning-line',
      text: 'Multas podem ultrapassar R$ 200.000',
      color: 'text-red-600'
    },
    {
      icon: 'ri-alarm-warning-line',
      text: 'Fiscalizações sem aviso prévio',
      color: 'text-orange-600'
    },
    {
      icon: 'ri-user-follow-line',
      text: 'Autuações por trabalhador',
      color: 'text-amber-600'
    },
    {
      icon: 'ri-close-circle-line',
      text: 'Risco de interdição e processos',
      color: 'text-red-700'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center">
              Estar em dia não é opção. É proteção.
            </h2>
          </div>

          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {risks.map((risk, index) => (
                <div key={index} className="flex items-start gap-4 p-6 bg-gray-50 rounded-xl border-l-4 border-amber-500">
                  <div className="flex items-center justify-center w-12 h-12 bg-white rounded-full flex-shrink-0">
                    <i className={`${risk.icon} text-2xl ${risk.color}`}></i>
                  </div>
                  <p className="text-lg font-semibold text-gray-900 pt-2">{risk.text}</p>
                </div>
              ))}
            </div>

            <div className="bg-secondary-50 border-l-4 border-secondary-500 p-6 rounded-lg">
              <p className="text-lg text-gray-800 leading-relaxed">
                <strong className="text-secondary-600">A fiscalização não avisa quando vai chegar.</strong> E quando chega, cobra tudo de uma vez. Não deixe sua empresa vulnerável. A regularização preventiva é sempre mais barata e mais segura do que lidar com as consequências depois.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

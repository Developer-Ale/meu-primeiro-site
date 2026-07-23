export default function Services() {
  const services = [
    {
      title: "Landing Pages",
      description: "Páginas de conversão rápidas e otimizadas para capturar leads e vendas.",
    },
    {
      title: "Sites Institucionais",
      description: "Presença online completa para empresas que querem transmitir credibilidade.",
    },
    {
      title: "Manutenção e Suporte",
      description: "Atualizações, ajustes e suporte contínuo para manter seu site sempre no ar.",
    },
  ];

  return (
    <section className="px-6 py-24 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-4">
          O que eu faço
        </h2>
        <p className="text-slate-600 text-center max-w-xl mx-auto mb-16">
          Soluções sob medida para cada tipo de projeto e necessidade.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="p-8 rounded-xl border border-slate-200 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Conversa inicial",
      description: "Entendemos sua necessidade, objetivo e referências de estilo.",
    },
    {
      number: "02",
      title: "Proposta e prazo",
      description: "Você recebe um orçamento claro e um prazo de entrega definido.",
    },
    {
      number: "03",
      title: "Desenvolvimento",
      description: "Construímos o site com atualizações periódicas do progresso.",
    },
    {
      number: "04",
      title: "Entrega e suporte",
      description: "Site no ar, com orientação de uso e suporte para ajustes.",
    },
  ];

  return (
    <section className="px-6 py-24 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-4">
          Como funciona
        </h2>
        <p className="text-slate-600 text-center max-w-xl mx-auto mb-16">
          Um processo simples, transparente e sem complicação.
        </p>
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number}>
              <span className="text-4xl font-bold text-slate-300">
                {step.number}
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-3 mb-2">
                {step.title}
              </h3>
              <p className="text-slate-600 text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
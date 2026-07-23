export default function Testimonials() {
  const testimonials = [
    {
      name: "Mariana Souza",
      role: "Dona de loja de roupas",
      quote: "O site ficou muito mais profissional do que eu esperava, e o processo foi rápido e sem complicação.",
    },
    {
      name: "Rafael Lima",
      role: "Personal trainer",
      quote: "Finalmente tenho um lugar pra mandar meus clientes conhecerem meu trabalho. Recomendo demais.",
    },
    {
      name: "Camila Torres",
      role: "Advogada autônoma",
      quote: "Atendimento atencioso e o resultado passou confiança pros meus clientes desde o primeiro acesso.",
    },
  ];

  return (
    <section className="px-6 py-24 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-4">
          O que dizem meus clientes
        </h2>
        <p className="text-slate-600 text-center max-w-xl mx-auto mb-16">
          Experiências reais de quem já confiou no meu trabalho.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="p-8 rounded-xl bg-slate-50 border border-slate-200"
            >
              <p className="text-slate-600 italic mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <p className="font-bold text-slate-900">{testimonial.name}</p>
              <p className="text-sm text-slate-500">{testimonial.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import Link from "next/link";

export default function CtaFinal() {
  return (
    <section className="px-6 py-24 bg-slate-900 text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Pronto para tirar seu site do papel?
        </h2>
        <p className="text-slate-300 mb-8">
          Vamos conversar sobre seu projeto e criar algo que realmente representa o seu negócio.
        </p>
        <Link
          href="/contato"
          className="inline-block bg-white text-slate-900 px-8 py-3 rounded-lg font-medium hover:bg-slate-200 transition"
        >
          Falar agora
        </Link>
      </div>
    </section>
  );
}
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Sobre() {
    return (
    <>
        <Header />
        <section className="px-6 py-24 max-w-3xl mx-auto">
        <section className="flex-1 px-6 py-24 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
          Sobre nós
        </h2>
        <p className="text-lg text-slate-600 leading-relaxed">
          Criamos sites modernos e sob medida para empresas e profissionais que
          querem uma presença online rápida, bonita e funcional. Unimos
          tecnologia de ponta com atenção aos detalhes de cada cliente.
        </p>
      </section>
      </section>
      <Footer />
    </>
  );
}
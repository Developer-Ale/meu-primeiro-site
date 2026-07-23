import Header from "./components/Header";
import Footer from "./components/Footer";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import CtaFinal from "./components/CtaFinal";

export default function Home() {
  return (
    <>
      <Header />
      <section className="flex flex-col items-center justify-center text-center px-6 py-24 bg-slate-50 min-h-[80vh]">
      <section className="flex-1 px-6 py-24 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 max-w-3xl">
            Sites rápidos, bonitos e feitos sob medida
          </h2>
          <p className="text-lg text-slate-600 mt-6 max-w-xl mx-auto">
            Desenvolvimento de sites modernos para empresas e profissionais que querem presença online de verdade.
          </p>
          <button className="mt-8 bg-slate-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-slate-700 transition">
            Solicitar orçamento
          </button>
      </section>
      </section>
      <Services />
      <HowItWorks />
      <Testimonials />
      <CtaFinal />
      <Footer />
    </>
  );
} 
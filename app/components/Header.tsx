export default function Header() {
  return (
    <header className="bg-slate-900 text-white px-8 py-4 flex items-center justify-between">
      <h1 className="text-xl font-bold">Meu Primeiro Site</h1>
      <nav className="flex gap-6 text-sm">
        <a href="/" className="hover:text-slate-300 transition">Início</a>
        <a href="/sobre" className="hover:text-slate-300 transition">Sobre</a>
        <a href="contato" className="hover:text-slate-300 transition">Contato</a>
      </nav>
    </header>
  );
}
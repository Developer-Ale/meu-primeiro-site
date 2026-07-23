import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-slate-900 text-white px-8 py-4 flex items-center justify-between">
      <h1 className="text-xl font-bold">Meu Primeiro Site</h1>
      <nav className="flex gap-6 text-sm">
        <Link href="/" className="hover:text-slate-300 transition">
          Início
        </Link>
        <Link href="/sobre" className="hover:text-slate-300 transition">
          Sobre
        </Link>
        <Link href="/contato" className="hover:text-slate-300 transition">
          Contato
        </Link>
      </nav>
    </header>
  );
}

'use client';
import Link from 'next/link';

export default function Navigation() {
  return (
    <header className="fixed top-0 w-full z-50 px-6 py-6">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4 rounded-full border border-white/10 bg-[#020617]/80 backdrop-blur-xl shadow-2xl">
        <Link href="/" className="text-2xl font-bold tracking-tighter text-white">
          ZeyroHub<span className="text-cyan-500">.</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {['Services', 'Portfolio', 'Contact'].map((item) => (
            <Link key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
              {item}
            </Link>
          ))}
          <Link href="#contact" className="px-6 py-2.5 bg-white text-black rounded-full text-sm font-bold hover:bg-cyan-400 transition-all">
            Book a Chat
          </Link>
        </div>
      </nav>
    </header>
  );
}
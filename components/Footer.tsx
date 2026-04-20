'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Inline SVG icons definition to avoid "undefined" errors
  const socialLinks = [
    {
      name: 'Github',
      href: '#',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
      )
    },
    {
      name: 'Linkedin',
      href: '#',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
      )
    },
    {
      name: 'Mail',
      href: 'mailto:hello@zeyrohub.com',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
      )
    }
  ];

  return (
    <footer className="relative mt-20 border-t border-white/5 bg-[#020617] pt-20 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 mb-16">
          
          <div className="lg:col-span-6 space-y-6">
            <Link href="/" className="text-2xl font-bold tracking-tighter text-white">
              ZeyroHub<span className="text-cyan-500">.</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Crafting high-performance digital solutions with precision.
            </p>
            
            {/* Icons Array Mapping - Fixed Version */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.href}
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-6">
            <div className="space-y-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-white">Company</h4>
                <ul className="space-y-4 text-sm text-slate-400">
                    <li><Link href="#services" className="hover:text-cyan-400 transition-colors">Services</Link></li>
                    <li><Link href="#portfolio" className="hover:text-cyan-400 transition-colors">Portfolio</Link></li>
                </ul>
            </div>
            <div className="space-y-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-white">Legal</h4>
                <ul className="space-y-4 text-sm text-slate-400">
                    <li><Link href="#" className="hover:text-cyan-400 transition-colors">Privacy</Link></li>
                    <li><Link href="#" className="hover:text-cyan-400 transition-colors">Terms</Link></li>
                </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex justify-between items-center">
          <p className="text-[11px] font-medium uppercase tracking-widest text-slate-500">
            © {currentYear} ZeyroHub.
          </p>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">System Live</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
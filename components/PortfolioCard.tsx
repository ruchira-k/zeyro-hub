'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface PortfolioCardProps {
  title: string;
  category: string;
  summary: string;
}

export default function PortfolioCard({ title, category, summary }: PortfolioCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative rounded-[2.5rem] bg-white/[0.03] border border-white/10 p-8 transition-all duration-500 hover:bg-white/[0.06] hover:border-cyan-500/50"
    >
      {/* Accent Gradient Blur (Hover wunaama witharak penena highlight ekak) */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2.5rem]" />

      <div className="relative z-10">
        <div className="flex justify-between items-start">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full">
            {category}
          </span>
          <div className="p-2 rounded-full bg-white/5 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-300">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        <h3 className="mt-6 text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
          {title}
        </h3>
        
        <p className="mt-3 text-sm leading-relaxed text-slate-400 group-hover:text-slate-300 transition-colors">
          {summary}
        </p>

        {/* 2026 Design Touch: Visual Separator */}
        <div className="mt-8 h-px w-full bg-gradient-to-r from-white/10 to-transparent" />
        
        <div className="mt-4 flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse" />
          <span className="text-[10px] font-medium text-slate-500 uppercase tracking-widest">Case Study Available</span>
        </div>
      </div>
    </motion.article>
  );
}
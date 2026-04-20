"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Zap, Code2, Globe, Layout, Cpu } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import PortfolioCard from "@/components/PortfolioCard";
import ServiceCard from "@/components/ServiceCard";
import TechBadge from "@/components/TechBadge";

const services = [
  {
    title: "Product engineering",
    description:
      "Build scalable web and mobile platforms with clean architecture and rapid iteration.",
    icon: <Code2 className="w-6 h-6 text-cyan-400" />,
  },
  {
    title: "Cloud-native delivery",
    description:
      "Design resilient, serverless, and microservices-driven systems optimized for growth.",
    icon: <Globe className="w-6 h-6 text-blue-400" />,
  },
  {
    title: "Design systems",
    description:
      "Create polished user experiences with accessible interfaces and motion-led interactions.",
    icon: <Layout className="w-6 h-6 text-purple-400" />,
  },
];

const portfolio = [
  {
    title: "LaunchPad AI",
    category: "SaaS platform",
    summary: "A responsive analytics workspace for data teams.",
  },
  {
    title: "Nexa Commerce",
    category: "Marketplace",
    summary: "A modular shopping experience with headless commerce.",
  },
  {
    title: "Pulse Health",
    category: "Enterprise app",
    summary: "A HIPAA-ready telehealth suite with secure scheduling.",
  },
];

const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Prisma",
  "Framer Motion",
  "Redux",
];

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-cyan-500/30 overflow-x-hidden">
      <Navigation />

      {/* Modern Mesh Gradient Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-cyan-500/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[100px]" />
      </div>

      <main className="relative z-10 space-y-32 pb-20">
        {/* --- BENTO HERO SECTION --- */}
        
        <section
          id="hero"
          className="relative pt-32 pb-20 px-6 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-center text-center mb-20">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400">
                  ZeyroHub Startup Partner 2026
                </span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.95] mb-8"
              >
                Building the next <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                  generation
                </span>{" "}
                of software.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-slate-400 text-lg md:text-xl max-w-2xl mb-10"
              >
                Engineering high-performance platforms with user-first design
                and resilient architecture.
              </motion.p>

              {/* Tech Badges Container - Hero eka yatin lassanata badges tika penna */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap justify-center gap-3 mb-12 max-w-3xl"
              >
                {techStack.map((tech) => (
                  <TechBadge key={tech} label={tech} />
                ))}
              </motion.div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-5 items-center justify-center">
                <a
                  href="#contact"
                  className="px-10 py-5 bg-cyan-500 text-black rounded-2xl font-bold hover:bg-cyan-400 transition-all flex items-center gap-2 group"
                >
                  Start a Project{" "}
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Bento Feature Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div
                whileHover={{ y: -5 }}
                className="p-8 rounded-[2.5rem] bg-white/[0.03] border border-white/10 backdrop-blur-sm"
              >
                <Zap className="w-8 h-8 text-cyan-500 mb-6" />
                <h3 className="text-xl font-bold mb-2">Rapid Iteration</h3>
                <p className="text-slate-400 text-sm">
                  MVPs shipped in 2-4 weeks.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="p-8 rounded-[2.5rem] bg-white/[0.03] border border-white/10 backdrop-blur-sm md:mt-8"
              >
                <Cpu className="w-8 h-8 text-purple-500 mb-6" />
                <h3 className="text-xl font-bold mb-2">Modern Stack</h3>
                <p className="text-slate-400 text-sm">
                  Next.js 15 & Type-safe development.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="p-8 rounded-[2.5rem] bg-white/[0.03] border border-white/10 backdrop-blur-sm"
              >
                <Globe className="w-8 h-8 text-blue-500 mb-6" />
                <h3 className="text-xl font-bold mb-2">Global Scale</h3>
                <p className="text-slate-400 text-sm">
                  Resilient cloud architectures.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
        {/* --- SERVICES --- */}
        <section id="services" className="px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Strategic Engineering
            </h2>
            <p className="text-slate-400">
              Accelerating delivery for growth-stage companies.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service, i) => (
              <ServiceCard key={i} {...service} index={i} />
            ))}
          </div>
        </section>
        {/* --- PORTFOLIO --- */}
        <section id="portfolio" className="px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Featured Work
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {portfolio.map((project, i) => (
              <PortfolioCard key={i} {...project} />
            ))}
          </div>
        </section>
        {/* --- CONTACT --- */}
        <section id="contact" className="px-6 max-w-5xl mx-auto">
          <div className="rounded-[3rem] p-8 md:p-16 bg-white/[0.02] border border-white/10 backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-10 text-9xl font-bold">
              @
            </div>
            <div className="relative z-10 grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
                  Ready to ship?
                </h2>
                <p className="text-slate-400">
                  Share your goals, and we'll build a tailored proposal for your
                  team.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

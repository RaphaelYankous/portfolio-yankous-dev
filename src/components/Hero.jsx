import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import { Code2, Rocket, Github, Linkedin } from 'lucide-react';
import { GITHUB_URL, LINKEDIN_URL, typewriterStrings } from '../data';
import { prefersReducedMotion } from '../utils';

// Partículas carregadas sob demanda: tira ~100kb do bundle inicial
const ParticlesBg = lazy(() => import('./ParticlesBg'));

const Hero = () => {
  const [showParticles, setShowParticles] = useState(false);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    // espera o navegador ficar ocioso para não competir com o primeiro render
    const id = 'requestIdleCallback' in window
      ? window.requestIdleCallback(() => setShowParticles(true))
      : setTimeout(() => setShowParticles(true), 300);
    return () => ('cancelIdleCallback' in window ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-grid opacity-40" />
        {showParticles && (
          <Suspense fallback={null}>
            <ParticlesBg />
          </Suspense>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-dark/80 to-brand-dark" />
      </div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-brand-secondary/30 rounded bg-brand-secondary/10 text-brand-secondary text-xs font-bold tracking-[0.2em] uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            Disponível para novos projetos
          </div>

          <p className="font-mono text-sm text-brand-primary mb-3 tracking-wide">Raphael Yankous · Yankous Dev Web</p>

          <h1 className="text-5xl md:text-7xl font-black leading-[1.05] mb-6 text-white min-h-[2.2em]">
            {/* texto estável para buscadores e leitores de tela; o typewriter é só visual */}
            <span className="sr-only">Raphael Yankous, desenvolvedor web: criação de sites e sistemas que geram resultado</span>
            <span aria-hidden="true" className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
              <Typewriter
                options={{ strings: typewriterStrings, autoStart: true, loop: true, delay: 45, deleteSpeed: 25, pauseFor: 2200 }}
              />
            </span>
          </h1>

          <p className="text-gray-400 text-lg mb-8 leading-relaxed max-w-xl border-l-2 border-brand-primary pl-6">
            Transformo sua presença digital com engenharia de software de ponta. Design futurista, performance extrema e foco em conversão.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#planos"
              className="bg-white text-black font-bold py-4 px-8 rounded-sm inline-flex items-center justify-center gap-2 hover:bg-brand-primary transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(0,242,255,0.4)]"
            >
              Ver Planos <Rocket size={18} />
            </a>
            <a
              href="#projetos"
              className="border border-white/20 text-white font-bold py-4 px-8 rounded-sm inline-flex items-center justify-center gap-2 hover:border-brand-primary hover:text-brand-primary transition-all duration-300"
            >
              Ver Projetos
            </a>
            <div className="flex gap-4 items-center justify-center sm:justify-start px-2">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-gray-400 hover:text-white transition-transform hover:scale-125">
                <Github size={24} />
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-[#0077b5] transition-transform hover:scale-125">
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden lg:block relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/20 to-brand-secondary/20 rounded-full blur-[100px] animate-pulse" />

          <div className="relative bg-[#111]/90 backdrop-blur-xl border border-white/10 p-8 rounded-xl shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-500 group hover:border-brand-primary/30 animate-float">
            <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500 group-hover:animate-pulse" />
                <div className="w-3 h-3 rounded-full bg-yellow-500 group-hover:animate-pulse delay-75" />
                <div className="w-3 h-3 rounded-full bg-green-500 group-hover:animate-pulse delay-150" />
              </div>
              <span className="text-xs font-mono text-gray-500 flex items-center gap-1"><Code2 size={12} /> profile.tsx</span>
            </div>

            <div className="space-y-3 font-mono text-sm leading-relaxed">
              <div className="flex gap-2">
                <span className="text-brand-secondary">const</span>
                <span className="text-brand-primary">developer</span>
                <span className="text-white">=</span>
                <span className="text-yellow-400">{'{'}</span>
              </div>
              <div className="pl-6 text-gray-400">
                name: <span className="text-green-400">"Raphael Yankous"</span>,<br />
                role: <span className="text-green-400">"Full Stack Engineer"</span>,<br />
                skills: [<br />
                &nbsp;&nbsp;<span className="text-orange-400">"React"</span>, <span className="text-orange-400">"Next.js"</span>,<br />
                &nbsp;&nbsp;<span className="text-orange-400">"Tailwind"</span>, <span className="text-orange-400">"Node"</span><br />
                ],<br />
                available: <span className="text-brand-secondary">true</span>,<br />
                focus: <span className="text-brand-primary">"High Performance"</span>
              </div>
              <div className="text-yellow-400">{'}'}</div>
              <div className="text-gray-500 flex items-center gap-2 pt-2">
                {'//'} Building the future... <span className="w-2 h-4 bg-brand-primary animate-pulse" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <a href="#solucoes" aria-label="Rolar para baixo" className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-brand-primary rounded-full animate-bounce" />
        </div>
      </a>
    </section>
  );
};

export default Hero;

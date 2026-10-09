import { MessageCircle } from 'lucide-react';
import { whatsappLink } from './data';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SmoothScroll from './components/SmoothScroll';
import CommandPalette from './components/CommandPalette';
import PerformanceLive from './components/PerformanceLive';
import PlanFinder from './components/PlanFinder';
import TerminalSection from './components/TerminalSection';
import { ScrollProgress, CursorGlow, BackToTop } from './components/Effects';
import { Marquee, Stats, Services, Projects, Process, Plans, Faq, Contact } from './components/Sections';

const App = () => (
  <div className="font-sans text-gray-200 bg-brand-dark selection:bg-brand-primary selection:text-black overflow-x-hidden">
    <SmoothScroll />
    <CommandPalette />
    <ScrollProgress />
    <CursorGlow />
    <Navbar />

    <main>
      <Hero />
      <Marquee />
      <Stats />
      <Services />
      <Projects />
      <Process />
      <PerformanceLive />
      <PlanFinder />
      <Plans />
      <TerminalSection />
      <Faq />
    </main>

    <Contact />

    <BackToTop />
    <a
      href={whatsappLink('Olá! Vim pelo seu portfólio.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-[#25D366] text-white shadow-lg shadow-green-900/40 hover:scale-110 transition-transform"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
      <MessageCircle size={24} className="relative" />
    </a>
  </div>
);

export default App;

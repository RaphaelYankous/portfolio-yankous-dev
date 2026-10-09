import { useCallback, useMemo } from 'react';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';

const ParticlesBg = () => {
  const init = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  // menos partículas em telas pequenas = menos custo no celular
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      interactivity: {
        events: { onHover: { enable: !isMobile, mode: 'repulse' }, onClick: { enable: true, mode: 'push' }, resize: true },
        modes: { repulse: { distance: 120, duration: 0.4 }, push: { quantity: 3 } },
      },
      particles: {
        color: { value: ['#00f2ff', '#bd00ff'] },
        links: { color: '#ffffff', distance: 150, enable: true, opacity: 0.15, width: 1 },
        move: { enable: true, speed: 1.2, direction: 'none', outModes: { default: 'bounce' } },
        number: { density: { enable: true, area: 800 }, value: isMobile ? 30 : 70 },
        opacity: { value: 0.5 },
        shape: { type: 'circle' },
        size: { value: { min: 1, max: 3 } },
      },
      detectRetina: true,
    }),
    [isMobile]
  );

  return <Particles id="tsparticles" init={init} options={options} className="w-full h-full" />;
};

export default ParticlesBg;

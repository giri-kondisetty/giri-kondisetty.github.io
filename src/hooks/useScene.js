import { useEffect, useRef, useState } from 'react';

function heroCoversWindow() {
  const box = document.querySelector('.hero').getBoundingClientRect();
  return box.top <= 0 && box.bottom >= window.innerHeight;
}

export default function useScene({ canvasRef, enabled, theme, away }) {
  const world = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!canvasRef.current || !enabled) return undefined;
    let cancelled = false;
    let teardown = () => {};

    import('../scene/Scene').then(({ Scene }) => {
      if (cancelled || !canvasRef.current) return;
      const light = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1100;
      const instance = new Scene(canvasRef.current, { count: light ? 8000 : 22000 });
      world.current = instance;
      instance.setTheme(document.documentElement.getAttribute('data-theme') || 'light');
      instance.start();
      setReady(true);

      const pauseWhenCovered = () => {
        if (heroCoversWindow()) instance.stop();
        else instance.start();
      };
      // The first frame compiles the shaders, so it is drawn before any pause.
      const first = requestAnimationFrame(pauseWhenCovered);
      const onResize = () => {
        instance.resize();
        pauseWhenCovered();
      };
      const onPointer = (event) => {
        if (event.pointerType === 'touch') return;
        instance.setPointer((event.clientX / window.innerWidth) * 2 - 1, -((event.clientY / window.innerHeight) * 2 - 1), true);
      };
      const onLeave = () => instance.setPointer(0, 0, false);
      window.addEventListener('resize', onResize);
      window.addEventListener('scroll', pauseWhenCovered, { passive: true });
      window.addEventListener('pointermove', onPointer, { passive: true });
      document.addEventListener('pointerleave', onLeave);
      teardown = () => {
        cancelAnimationFrame(first);
        window.removeEventListener('scroll', pauseWhenCovered);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pointermove', onPointer);
        document.removeEventListener('pointerleave', onLeave);
        instance.dispose();
        world.current = null;
      };
    });

    return () => {
      cancelled = true;
      teardown();
    };
  }, [enabled, canvasRef]);

  useEffect(() => {
    world.current?.setTheme(theme);
  }, [theme, ready]);

  useEffect(() => {
    world.current?.setProgress(away ? 1 : 0);
  }, [away, ready]);

  return ready;
}

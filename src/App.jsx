import { useCallback, useEffect, useRef, useState } from 'react';
import { chapters, screens } from './content';
import Nav from './components/Nav';
import Pager from './components/Pager';
import ProgressBar from './components/ProgressBar';
import Rail from './components/Rail';
import useMinWidth from './hooks/useMinWidth';
import useReducedMotion from './hooks/useReducedMotion';
import useScene from './hooks/useScene';
import useStepScroll from './hooks/useStepScroll';
import useTheme from './hooks/useTheme';
import About from './sections/About';
import Background from './sections/Background';
import Contact from './sections/Contact';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import OpenSource from './sections/OpenSource';
import Parts from './sections/Parts';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import './screens.css';
import './App.css';

const LINKS = chapters.filter((c) => c.id !== 'intro' && c.header !== false);
const FIRST = {};
screens.forEach((s, i) => {
  if (!(s.group in FIRST)) FIRST[s.group] = i;
});

const LONGEST_GLIDE = 1500;

function address(index) {
  const url = new URL(window.location.href);
  url.hash = index === 0 ? '' : screens[index].id;
  return url.href;
}

function linked() {
  const { hash } = window.location;
  return hash ? screens.findIndex((s) => `#${s.id}` === hash) : 0;
}

function webglAvailable() {
  try {
    const probe = document.createElement('canvas');
    return Boolean(probe.getContext('webgl2') || probe.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const reduced = useReducedMotion();
  const [gl] = useState(webglAvailable);
  const wide = useMinWidth(1100);
  const snap = wide && !reduced;
  const scene = gl && !reduced;
  const canvas = useRef(null);
  const [current, setCurrent] = useState(0);
  const screen = screens[current];
  const observed = useRef(0);
  const goal = useRef(null);
  const ready = useScene({ canvasRef: canvas, enabled: scene, theme, away: current > 0 });

  useEffect(() => {
    if (!snap) return undefined;
    document.documentElement.classList.add('snap');
    return () => document.documentElement.classList.remove('snap');
  }, [snap]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(Number(entry.target.dataset.screen));
        }
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    );
    document.querySelectorAll('[data-screen]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    observed.current = current;
    if (goal.current?.index === current) goal.current = null;
  }, [current]);

  const here = useCallback(() => {
    const { index, at } = goal.current ?? {};
    return performance.now() - at < LONGEST_GLIDE ? index : observed.current;
  }, []);

  // Safari throws after 100 history calls in 30 seconds, so only a screen the page rests on is written.
  useEffect(() => {
    const timer = setTimeout(() => {
      const url = address(here());
      if (url !== window.location.href) window.history.replaceState(window.history.state, '', url);
    }, 250);
    return () => clearTimeout(timer);
  }, [current, here]);

  const goTo = useCallback((index) => {
    goal.current = { index, at: performance.now() };
    document.querySelector(`[data-screen="${index}"]`)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, [reduced]);

  useEffect(() => {
    const index = linked();
    if (index < 1) return undefined;
    const open = () => document.getElementById(screens[index].id).scrollIntoView({ behavior: 'instant', block: 'start' });
    const settle = () => {
      if (here() === index) open();
    };
    goal.current = { index, at: performance.now() };
    open();
    // Text above the screen changes height as its fonts arrive; they start loading with the first frame.
    const frame = requestAnimationFrame(() => document.fonts.ready.then(settle));
    return () => cancelAnimationFrame(frame);
  }, [here]);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const onPop = () => {
      const index = linked();
      if (index >= 0) goTo(index);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [goTo]);

  const step = useCallback(
    (direction) => {
      const next = Math.min(Math.max(here() + direction, 0), screens.length - 1);
      if (next === here()) return false;
      goTo(next);
      return true;
    },
    [here, goTo],
  );

  useStepScroll({ here, enabled: snap, goTo, step });

  const jump = useCallback(
    (event, id) => {
      event.preventDefault();
      if (!(id in FIRST)) return;
      if (address(FIRST[id]) !== window.location.href) window.history.pushState(null, '', address(FIRST[id]));
      goTo(FIRST[id]);
    },
    [goTo],
  );

  const wrap = (index, children, className = '') => (
    <div key={screens[index].id} id={screens[index].id} className={`screen screen--plain ${className} ${current === index ? 'is-active' : ''}`} data-screen={index}>
      {children}
    </div>
  );

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <canvas ref={canvas} className={`gl ${ready ? 'is-ready' : ''}`} aria-hidden="true" />
      <div className="veil" aria-hidden="true" />
      <ProgressBar />
      <Nav theme={theme} onToggle={toggleTheme} active={screen.group} onJump={jump} links={LINKS} menu={chapters} />
      <Rail active={screen.group} onJump={jump} items={chapters} />
      <main id="main" tabIndex={-1} className="page">
        {screens.map((s, i) => {
          if (s.kind === 'hero') return wrap(i, <Hero onJump={jump} />);
          if (s.kind === 'about') return wrap(i, <About reduced={reduced} />);
          if (s.kind === 'experience') return wrap(i, <Experience />, 'screen--tight');
          if (s.kind === 'projects') return wrap(i, <Projects theme={theme} reduced={reduced} />, 'screen--tight');
          if (s.kind === 'parts') return wrap(i, <Parts theme={theme} />, 'screen--tight');
          if (s.kind === 'opensource') return wrap(i, <OpenSource />, 'screen--tight');
          if (s.kind === 'background') return wrap(i, <Background />, 'screen--tight');
          if (s.kind === 'skills') return wrap(i, <Skills />, 'screen--tight');
          return wrap(i, <Contact />);
        })}
      </main>
      {snap && current > 0 && <Pager current={current} total={screens.length} onGo={step} />}
    </>
  );
}

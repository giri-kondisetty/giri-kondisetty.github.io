import { useEffect, useRef, useState } from 'react';
import './Film.css';

const WIDTH = 2240;
const HEIGHT = 1260;

export default function Film({ name, theme, reduced, label }) {
  const frame = useRef(null);
  const video = useRef(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (inView && !paused) node.play().catch(() => {});
    else node.pause();
  }, [inView, paused, theme, reduced]);

  return (
    <div ref={frame} className="film">
      {reduced ? (
        <img src={`work/${name}-${theme}.jpg`} alt={label} width={WIDTH} height={HEIGHT} loading="lazy" />
      ) : (
        <>
          <video key={theme} ref={video} muted loop playsInline preload="none" poster={`work/${name}-${theme}-start.jpg`} width={WIDTH} height={HEIGHT} aria-label={label}>
            <source src={`work/${name}-${theme}.mp4`} type="video/mp4" />
          </video>
          <button type="button" className={`film__toggle ${paused ? 'is-paused' : ''}`} onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Play film' : 'Pause film'}>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
              {paused ? <path d="M4.5 2.8v10.4L13 8z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}
            </svg>
          </button>
        </>
      )}
    </div>
  );
}

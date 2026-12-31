'use client';
import { useEffect, useRef } from 'react';
// Content is visible by default; only elements below the screen wait to rise in.
export default function Reveal({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('pre');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.remove('pre'); io.disconnect(); } });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className="reveal">{children}</div>;
}

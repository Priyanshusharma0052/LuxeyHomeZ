'use client';
import { createContext, useContext, useEffect, useState } from 'react';
const Ctx = createContext({ saved: [], toggle() {} });
export const useSaved = () => useContext(Ctx);
export function SavedProvider({ children }) {
  const [saved, setSaved] = useState([]);
  useEffect(() => { try { setSaved(JSON.parse(localStorage.getItem('lhz-saved')) || []); } catch {} }, []);
  const toggle = (id) => setSaved((s) => {
    const next = s.includes(id) ? s.filter((x) => x !== id) : [...s, id];
    try { localStorage.setItem('lhz-saved', JSON.stringify(next)); } catch {}
    return next;
  });
  return <Ctx.Provider value={{ saved, toggle }}>{children}</Ctx.Provider>;
}
export function Heart({ p }) {
  const { saved, toggle } = useSaved();
  return <button className="heart" aria-pressed={saved.includes(p.id)} aria-label={`Save ${p.name}`} onClick={() => toggle(p.id)}>♥</button>;
}

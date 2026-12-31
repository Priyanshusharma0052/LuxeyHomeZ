'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PROJECTS } from '@/lib/data';
import { useSaved } from './Saved';

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const { saved } = useSaved();
  useEffect(() => { setOpen(false); document.activeElement?.blur(); }, [path]);
  const A = ({ href, children }) => <Link href={href} aria-current={path === href ? 'page' : undefined}>{children}</Link>;
  const Drop = ({ href, label, items }) => (
    <div className="drop"><A href={href}>{label} ▾</A><div>{items.map(([h, t]) => <A key={h} href={h}>{t}</A>)}</div></div>
  );
  return (
    <header><div className="wrap">
      <Link className="logo" href="/"><span className="logoMark">L</span><span>LuxeyHomeZ</span></Link>
      <button id="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav id="nav" className={open ? 'open' : ''}>
        <A href="/">Home</A><A href="/about/">About us</A>
        <Drop href="/properties/" label="Properties" items={[['/properties/residential/', 'Residential'], ['/properties/flats/', 'Flats'], ['/properties/villas/', 'Villas'], ['/properties/plots/', 'Plots'], ['/properties/commercial/', 'Commercial'], ['/properties/farm/', 'Agricultural']]} />
        <Drop href="/buy-sell/" label="Buy / Sell" items={[['/buy-sell/', 'How it works'], ['/services/', 'Services'], ['/emi/', 'EMI calculator'], ['/faq/', 'Buyer FAQs']]} />
        <Drop href="/projects/" label="Projects" items={PROJECTS.map((p, i) => [`/projects/${i + 1}/`, p.name])} />
        <A href="/contact/">Contact</A><A href="/saved/">♥ {saved.length}</A>
      </nav>
      <Link className="headerCta" href="/contact/">Book a site visit <span>↗</span></Link>
    </div></header>
  );
}

import Link from 'next/link';
import { artSvg } from '@/lib/art';
import { PROJECTS, SERVICES, PHOTO, SERVICE_PHOTO, priceOf, sizeOf } from '@/lib/data';
import { Heart } from './Saved';
import Reveal from './Reveal';

export const Art = ({ type, alt = '' }) => <span className="photoArt"><img src={PHOTO[type] || PHOTO.Flat} alt={alt} loading="lazy" /></span>;

export function Card({ p }) {
  return (
    <article className="prop">
      <div className="art">
        <Link href={`/property/${p.id}/`} aria-label={p.name}><Art type={p.type} alt={p.name} /></Link>
        <span className="tag">Featured · {p.deal === 'rent' ? 'For rent' : 'For sale'}</span>
        <Heart p={p} />
      </div>
      <div className="body">
        <div className="price">{priceOf(p)}</div>
        <h3>{p.name}</h3>
        <div className="meta">{p.place}<br />{sizeOf(p)}</div>
        <Link className="btn ghost" href={`/property/${p.id}/`}>View details</Link>
      </div>
    </article>
  );
}
export const ProjectTiles = () => (
  <div className="projectGrid">{PROJECTS.map((p, i) => (
    <Reveal key={p.name}><Link className="projectCard" href={`/projects/${i + 1}/`}><Art type={p.type} alt={p.name} /><div className="cardCopy"><span className="cardKicker">{p.status}</span><h3>{p.name}</h3><p>{p.text}</p><span className="arrowLink">Explore project <span>↗</span></span></div></Link></Reveal>
  ))}</div>
);
export const ServiceTiles = () => (
  <div className="serviceGrid">{SERVICES.map(([slug, name, text], i) => (
    <Reveal key={slug}><Link className="serviceCard" href={`/services/${slug}/`}><div className="serviceImage"><img src={SERVICE_PHOTO[slug]} alt="" loading="lazy" /><span>0{i + 1}</span></div><div className="cardCopy"><h3>{name}</h3><p>{text}</p><span className="arrowLink">See how it works <span>↗</span></span></div></Link></Reveal>
  ))}</div>
);
export const Crumbs = ({ items }) => (
  <p className="crumbs"><Link href="/">Home</Link>{items.map(([t, h]) => <span key={t}> / {h ? <Link href={h}>{t}</Link> : t}</span>)}</p>
);

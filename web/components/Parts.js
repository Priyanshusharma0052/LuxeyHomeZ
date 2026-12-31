import Link from 'next/link';
import { artSvg } from '@/lib/art';
import { PROJECTS, SERVICES, PHOTO, priceOf, sizeOf } from '@/lib/data';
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
  <div className="tiles">{PROJECTS.map((p, i) => (
    <Reveal key={p.name}><Link className="tile" href={`/projects/${i + 1}/`}><Art type={p.type} /><h3>{p.name}</h3><p>{p.place}. {p.status}.</p></Link></Reveal>
  ))}</div>
);
export const ServiceTiles = () => (
  <div className="tiles">{SERVICES.map(([slug, name, text]) => (
    <Reveal key={slug}><Link className="tile" href={`/services/${slug}/`}><h3>{name}</h3><p>{text}</p></Link></Reveal>
  ))}</div>
);
export const Crumbs = ({ items }) => (
  <p className="crumbs"><Link href="/">Home</Link>{items.map(([t, h]) => <span key={t}> / {h ? <Link href={h}>{t}</Link> : t}</span>)}</p>
);

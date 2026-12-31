'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { CATS, LIST, sizeOf } from '@/lib/data';
import { Card } from './Parts';
import SearchForm from './SearchForm';

function Results({ category, params }) {
  const v = Object.fromEntries(['q', 'type', 'deal', 'sort'].map((k) => [k, params.get(k) || '']));
  if (category && !params.has('type')) v.type = CATS[category][0];
  const q = v.q.trim().toLowerCase();
  const out = LIST.filter((p) =>
    (!v.type || p.type === v.type || (v.type === 'Residential' && ['Flat', 'Villa'].includes(p.type))) &&
    (!v.deal || p.deal === v.deal) &&
    [p.name, p.place, sizeOf(p), p.type, p.text, ...p.points].join(' ').toLowerCase().includes(q));
  if (v.sort) out.sort((a, b) => (v.sort === 'up' ? a.price - b.price : b.price - a.price));
  return (
    <>
      <SearchForm key={params.toString()} values={v} />
      <p className="meta" role="status">{out.length} {out.length === 1 ? 'property' : 'properties'}</p>
      <div className="cards">{out.map((p) => <Card key={p.id} p={p} />)}</div>
      {!out.length && <p>No properties match. <Link href="/properties/">Clear all filters</Link></p>}
    </>
  );
}
function WithParams({ category }) { return <Results category={category} params={useSearchParams()} />; }
export default function Listing({ category }) {
  const c = category && CATS[category];
  return (
    <section id="properties"><div className="wrap">
      <h2>{c ? c[1] : 'Properties'}</h2>
      <p className="sub">{c ? c[2] + ' ' : ''}Listings are samples.</p>
      <Suspense fallback={<Results category={category} params={new URLSearchParams()} />}><WithParams category={category} /></Suspense>
    </div></section>
  );
}

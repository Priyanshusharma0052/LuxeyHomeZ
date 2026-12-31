'use client';
import Link from 'next/link';
import { LIST } from '@/lib/data';
import { Card } from '@/components/Parts';
import { useSaved } from '@/components/Saved';
export default function Page() {
  const { saved } = useSaved();
  const list = LIST.filter((p) => saved.includes(p.id));
  return (
    <section><div className="wrap"><h2>Saved properties</h2><p className="sub">Saved in this browser only.</p>
      <div className="cards">{list.map((p) => <Card key={p.id} p={p} />)}</div>
      {list.length ? <Link className="btn" href={`/contact/?visit=${list.map((p) => p.id).join(',')}`}>Ask to visit these</Link> : <p>Nothing saved yet. Tap the heart on any property. <Link href="/properties/">Browse properties</Link></p>}
    </div></section>
  );
}

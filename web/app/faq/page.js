import { FAQS } from '@/lib/data';
export const metadata = { title: 'FAQ' };
export default function Page() { return <section><div className="wrap"><h2>Common questions</h2>{FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>; }

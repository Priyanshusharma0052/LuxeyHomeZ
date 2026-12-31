import Link from 'next/link';
export const metadata = { title: 'Buy / Sell' };
const sides = [
  ['Buying', ['Tell us your budget and locality.', 'Get a shortlist.', 'Visit the sites with us.', 'Check the documents.', 'Register and get your keys.'], '/properties/', 'Find a property'],
  ['Selling', ['Send us your property details.', 'Agree the asking price.', 'We photograph and list it.', 'Meet serious buyers.', 'Complete the paperwork and handover.'], '/contact/?sell=1', 'List your property'],
];
export default function Page() {
  return (
    <section><div className="wrap"><h2>Buy or sell with us</h2><p className="sub">What happens at each step.</p>
      <div className="two">{sides.map(([t, steps, href, cta]) => <div className="box" key={t}><h3>{t}</h3><ol className="steps">{steps.map((s) => <li key={s}>{s}</li>)}</ol><Link className="btn" href={href}>{cta}</Link></div>)}</div>
    </div></section>
  );
}

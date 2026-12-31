import Link from 'next/link';
export const metadata = { title: 'About us' };
export default function Page() {
  return (
    <section><div className="wrap"><h2>About LuxeyHomeZ</h2><p className="sub">LuxeyHomeZ helps families and investors buy, sell and rent property with clear information and no rush.</p>
      <div className="tiles"><div className="box"><h3>Fit over volume</h3><p>We would rather show you three homes that suit you than thirty that don't.</p></div><div className="box"><h3>Papers first</h3><p>We ask for documents early, so problems show up before you pay.</p></div><div className="box"><h3>One point of contact</h3><p>The same team stays with you from first call to handover.</p></div></div>
      <p style={{ marginTop: 28 }}><Link className="btn" href="/services/">See our services</Link> <Link className="btn ghost" href="/faq/">Common questions</Link></p>
    </div></section>
  );
}

import Link from 'next/link';
import { SERVICES } from '@/lib/data';
import { Crumbs } from '@/components/Parts';
import EnquiryForm from '@/components/EnquiryForm';

const find = async (params) => { const { slug } = await params; return SERVICES.find((s) => s[0] === slug); };
export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(([slug]) => ({ slug }));
export async function generateMetadata({ params }) { return { title: (await find(params))[1] }; }

export default async function Page({ params }) {
  const [slug, name, text, steps, docs] = await find(params);
  return (
    <section><div className="wrap">
      <Crumbs items={[['Services', '/services/'], [name]]} />
      <h2>{name}</h2><p className="sub">{text}</p>
      <div className="detail">
        <div>
          <div className="box"><h3>How it works</h3><ol>{steps.map((x) => <li key={x}>{x}</li>)}</ol></div>
          <div className="box"><h3>Documents usually needed</h3><ul>{docs.map((x) => <li key={x}>{x}</li>)}</ul><p className="meta">The exact list depends on your state, lender and property.</p></div>
          {slug === 'loans' && <Link className="btn" href="/emi/">Open the EMI calculator</Link>}
        </div>
        <aside><EnquiryForm key={slug} message={`I would like help with: ${name}.`} /></aside>
      </div>
    </div></section>
  );
}

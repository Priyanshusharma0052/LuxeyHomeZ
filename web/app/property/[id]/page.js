import Link from 'next/link';
import { LIST, priceOf } from '@/lib/data';
import { Art, Card, Crumbs } from '@/components/Parts';
import { Heart } from '@/components/Saved';
import EnquiryForm from '@/components/EnquiryForm';

const find = async (params) => { const { id } = await params; return LIST.find((p) => p.id === +id); };
export const dynamicParams = false;
export const generateStaticParams = () => LIST.map((p) => ({ id: String(p.id) }));
export async function generateMetadata({ params }) { return { title: (await find(params)).name }; }

export default async function Page({ params }) {
  const p = await find(params);
  const rows = [['Type', p.type], ['For', p.deal === 'rent' ? 'Rent' : 'Sale'], ['Locality', p.place], ['Area', p.size], ...(p.bed ? [['Bedrooms', p.bed]] : []), ['Furnishing', p.furnish], ['Facing', p.facing], ['Property code', 'LHZ-' + String(p.id).padStart(3, '0')]];
  const similar = LIST.filter((x) => x.id !== p.id && (x.type === p.type || x.place === p.place)).slice(0, 3);
  return (
    <section><div className="wrap">
      <Crumbs items={[['Properties', '/properties/'], [p.name]]} />
      <h2>{p.name}</h2><p className="sub">{p.place}. Sample listing.</p>
      <div className="detail">
        <div>
          <div className="box art"><Art type={p.type} /><Heart p={p} /></div>
          <div className="box"><h3>Overview</h3><p>{p.text}</p></div>
          <div className="box"><h3>Details</h3><table><tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table></div>
          <div className="box"><h3>Features</h3><ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
        <aside>
          <div className="box"><div className="price">{priceOf(p)}</div>
            {p.deal === 'rent' ? <p className="meta">Deposit and maintenance are agreed with the owner.</p> : <><p className="meta">Stamp duty and registration are extra.</p><Link className="btn ghost" href={`/emi/?loan=${p.price * 0.8}`}>Estimate EMI on 80%</Link></>}
          </div>
          <EnquiryForm key={p.id} message={`I am interested in ${p.name}, ${p.place} (${priceOf(p)}).`} />
        </aside>
      </div>
      {similar.length > 0 && <><h3 className="more">Similar properties</h3><div className="cards">{similar.map((x) => <Card key={x.id} p={x} />)}</div></>}
    </div></section>
  );
}

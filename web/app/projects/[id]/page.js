import { PROJECTS } from '@/lib/data';
import { Art, Crumbs } from '@/components/Parts';
import EnquiryForm from '@/components/EnquiryForm';

const find = async (params) => PROJECTS[(await params).id - 1];
export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((_, i) => ({ id: String(i + 1) }));
export async function generateMetadata({ params }) { return { title: (await find(params)).name }; }

export default async function Page({ params }) {
  const p = await find(params);
  return (
    <section><div className="wrap">
      <Crumbs items={[['Projects', '/projects/'], [p.name]]} />
      <h2>{p.name}</h2><p className="sub">{p.place}. {p.status}.</p>
      <div className="detail">
        <div>
          <div className="box art"><Art type={p.type} /></div>
          <div className="box"><h3>About the project</h3><p>{p.text}</p></div>
          <div className="box"><h3>Sizes and prices</h3><p>On request. Send the form for the current price list and layout.</p></div>
          {p.points.length > 0 && <div className="box"><h3>Highlights</h3><ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul></div>}
          <div className="box"><h3>Before you book</h3><p>Ask for the RERA registration number, approved layout, payment schedule and possession date in writing.</p></div>
        </div>
        <aside><EnquiryForm key={p.name} message={`I am interested in the ${p.name} project.`} /></aside>
      </div>
    </div></section>
  );
}

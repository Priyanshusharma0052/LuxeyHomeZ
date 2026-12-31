import Emi from '@/components/Emi';
export const metadata = { title: 'EMI calculator' };
export default function Page() { return <section><div className="wrap"><h2>EMI calculator</h2><p className="sub">An estimate only. Your lender's rate and fees will decide the real figure.</p><Emi /></div></section>; }

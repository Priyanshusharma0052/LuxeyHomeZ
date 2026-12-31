import Link from 'next/link';
import './globals.css';
import './animations.css';
import Header from '@/components/Header';
import { SavedProvider } from '@/components/Saved';

export const metadata = { title: { default: 'LuxeyHomeZ', template: '%s | LuxeyHomeZ' }, description: 'Property to buy, sell and rent in Dehradun.' };

const cols = [
  ['Explore', [['/', 'Home'], ['/about/', 'About us'], ['/projects/', 'Projects'], ['/faq/', 'FAQ']]],
  ['Properties', [['/properties/flats/', 'Flats'], ['/properties/villas/', 'Villas'], ['/properties/plots/', 'Plots'], ['/properties/commercial/', 'Commercial'], ['/properties/farm/', 'Agricultural']]],
  ['Help', [['/buy-sell/', 'Buy / Sell'], ['/services/', 'Services'], ['/emi/', 'EMI calculator'], ['/contact/', 'Contact']]],
  ['Your list', [['/saved/', 'Saved properties'], ['/privacy/', 'Privacy'], ['/terms/', 'Terms']]],
];
export default function Layout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head><link href="https://fonts.googleapis.com/css2?family=Marcellus&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet" /></head>
      <body>
        <SavedProvider>
          <Header />
          <main>{children}</main>
          <footer><div className="wrap footerTop"><div className="footerBrand"><Link className="footerLogo" href="/"><span className="logoMark">L</span> LuxeyHomeZ</Link><p>Thoughtful property advice for homes, land and investments across Dehradun.</p><Link className="footerEmail" href="/contact/">Start a conversation <span>↗</span></Link></div><div className="footerCols">
            {cols.slice(0,3).map(([h, links]) => <div key={h}><strong>{h}</strong>{links.map(([u, t]) => <Link key={u} href={u}>{t}</Link>)}</div>)}
          </div></div><div className="wrap footerBottom"><span>© 2026 LuxeyHomeZ</span><span>Independent property advisory · Dehradun</span><div><Link href="/privacy/">Privacy</Link><Link href="/terms/">Terms</Link></div></div></footer>
        </SavedProvider>
      </body>
    </html>
  );
}

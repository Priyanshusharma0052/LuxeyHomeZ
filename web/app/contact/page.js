import ContactForm from '@/components/ContactForm';
import { SITE } from '@/lib/data';
export const metadata = { title: 'Contact' };
export default function Page() {
  return (
    <section id="contact"><div className="wrap contact">
      <div><h2>Book a site visit</h2><p className="sub">Tell us what you are looking for and when you are free.</p>
        {[['Phone', SITE.phone], ['WhatsApp', SITE.whatsapp], ['Email', SITE.email], ['Office', SITE.address]].map(([k, v]) => <p key={k}><strong>{k}:</strong> {v || 'to be added'}</p>)}
      </div>
      <ContactForm />
    </div></section>
  );
}

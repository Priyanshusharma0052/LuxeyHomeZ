import Link from 'next/link';
import { LIST, CATS, TESTIMONIALS, AREAS, FAQS } from '@/lib/data';
import { Card, CategoryTiles, ProjectTiles, ServiceTiles } from '@/components/Parts';
import SearchForm from '@/components/SearchForm';
import Reveal from '@/components/Reveal';

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div className="eyebrow">Dehradun property advisory · Since 1998</div>
          <h1>Space to live well, <em>in the hills.</em></h1>
          <p>Thoughtfully shortlisted homes, plots and commercial spaces across Dehradun — with local guidance from first search to final paperwork.</p>
          <p className="pop">Popular: <Link href="/properties/?q=Rajpur+Road">Rajpur Road</Link> <Link href="/properties/?q=Sahastradhara">Sahastradhara</Link> <Link href="/properties/?q=3+BHK">3 BHK</Link> <Link href="/properties/plots/">Plots</Link> <Link href="/properties/commercial/">Commercial</Link></p>
        </div>
        <div className="heroPhoto" role="img" aria-label="Modern home surrounded by trees"></div>
        <svg className="heroLegacy" viewBox="0 0 1200 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path d="M0 230 170 120l130 80 190-140 200 150 160-100 180 120 170-90v190H0Z" fill="#dbe4fc"/>
    <path d="M0 285q300-55 620-15t580-10v70H0Z" fill="#cdd9f9"/>
    <g fill="#ffffff"><path d="M390 150h260v140H390z"/><path d="M650 195h200v95H650z"/></g>
    <g fill="#46518f"><path d="M370 136h300v16H370z"/><path d="M640 182h230v14H640z"/><path d="M370 214h290v9H370z"/></g>
    <g><path className="win" fill="#f7c97e" d="M415 162h70v50h-70zM500 162h130v50H500zM415 232h120v58H415zM675 215h150v55H675z"/></g>
    <path d="M565 232h50v58h-50z" fill="#5fae82"/>
    <g stroke="#46518f" strokeWidth="3"><path d="M450 162v50M543 162v50M586 162v50M455 232v58M495 232v58M725 215v55M775 215v55"/></g>
    <g fill="#5fae82"><ellipse cx="315" cy="215" rx="24" ry="75"/><ellipse cx="355" cy="250" rx="18" ry="45"/><ellipse cx="905" cy="232" rx="30" ry="62"/></g>
    <path d="M0 290h1200v40H0z" fill="#f8f9fb"/>
  </svg>
      </div>
      <div className="wrap"><SearchForm /></div>
      <section><div className="wrap"><div className="sectionIntro light"><div><div className="eyebrow">Find your next address</div><h2>Browse by type</h2></div><p>From a quiet hillside villa to a high-street investment, explore a more focused way to find property in Dehradun.</p></div><CategoryTiles categories={CATS} /></div></section>
      <section className="numbers"><div className="wrap"><div><strong>177</strong><span>properties in CRM inventory</span></div><div><strong>46</strong><span>plots currently tracked</span></div><div><strong>25+</strong><span>years of local insight</span></div><div><strong>24/7</strong><span>site visit support</span></div></div></section>
      <section className="band"><div className="wrap"><h2>Featured properties</h2><p className="sub">Sample listings.</p><div className="cards">{LIST.slice(0, 3).map((p) => <Reveal key={p.id}><Card p={p} /></Reveal>)}</div><Link className="btn" href="/properties/">See all properties</Link></div></section>
      <section><div className="wrap"><h2>Projects</h2><p className="sub">Townships and launches in Dehradun.</p><ProjectTiles /></div></section>
      <section className="band"><div className="wrap"><h2>Our services</h2><p className="sub">Open any service to see the steps and documents.</p><ServiceTiles /></div></section>
      <section className="process"><div className="wrap"><div className="sectionIntro"><div><div className="eyebrow">A considered process</div><h2>From first call to front door.</h2></div><p>Every move is different. Our job is to make the important parts feel simple, visible and well looked after.</p></div><div className="processGrid"><div><span>01</span><h3>Tell us your brief</h3><p>Budget, preferred corridor, lifestyle and the details that matter most to you.</p></div><div><span>02</span><h3>Shortlist with purpose</h3><p>We compare the right options, so your site visits are focused and useful.</p></div><div><span>03</span><h3>Move with clarity</h3><p>Paperwork, negotiation and handover coordinated by one accountable team.</p></div></div></div></section>
      <section className="pathways"><div className="wrap"><div className="sectionIntro light"><div><div className="eyebrow">Choose your route</div><h2>Built around your next move.</h2></div><p>Whether you are finding a home or building a portfolio, start with a conversation that is shaped around your goals.</p></div><div className="pathGrid"><Link href="/properties/residential/" className="pathCard pathHome"><span>For families</span><h3>Find a home that fits the way you live.</h3><p>Shortlists matched to commute, schools, light, space and the feeling you want from your everyday address.</p><b>Explore homes ↗</b></Link><Link href="/properties/commercial/" className="pathCard pathInvest"><span>For investors</span><h3>Find opportunities with a clearer outlook.</h3><p>Compare plots, commercial frontage and rental-ready properties with practical local context.</p><b>Explore investments ↗</b></Link></div></div></section>
      <section className="areas"><div className="wrap"><div className="sectionIntro light"><div><div className="eyebrow">Know the neighbourhood</div><h2>Explore Dehradun by locality.</h2></div><p>Every corridor has a different rhythm. Start with the area that feels closest to your next chapter.</p></div><div className="areaGrid">{AREAS.map(([name,text],i)=><Link href={`/properties/?q=${encodeURIComponent(name)}`} className="areaCard" key={name}><span>0{i+1}</span><h3>{name}</h3><p>{text}</p><b>View properties ↗</b></Link>)}</div></div></section>
      <section className="reviews"><div className="wrap"><div className="reviewHead"><div><div className="eyebrow">Words from the journey</div><h2>A little more confidence, every step.</h2></div><div className="rating"><strong>4.9</strong><span>★★★★★</span><small>Demo presentation reviews</small></div></div><div className="reviewGrid">{TESTIMONIALS.map((t,i)=><Reveal key={t.name}><article className="reviewCard"><div className="stars">★★★★★</div><p>“{t.quote}”</p><strong>{t.name}</strong><small>{t.role}</small><i>0{i+1}</i></article></Reveal>)}</div></div></section>
      <section className="faqHome"><div className="wrap faqGrid"><div><div className="eyebrow">Need a clearer answer?</div><h2>Questions buyers ask first.</h2><p className="sub">A quick starting point before you speak with an advisor. We can go deeper on a private call.</p><Link className="btn" href="/faq/">View all FAQs</Link></div><div>{FAQS.slice(0,4).map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
      <section className="story"><div className="wrap storyGrid"><div className="storyImage"></div><div><div className="eyebrow">A calmer way to buy property</div><h2>Good advice should feel like a clear view.</h2><p className="sub">From the first shortlist to the day you receive your keys, we coordinate the details that make a property decision feel confident: site visits, title checks, negotiation and handover.</p><Link className="btn" href="/about/">Meet your property partner</Link></div></div></section>
      <section className="quoteBand"><div className="wrap"><div className="eyebrow">The LuxeyHomeZ promise</div><h2>Less scrolling. More certainty.</h2><p>Tell us what you are looking for and we will shape a focused route through the right homes, neighbourhoods and opportunities.</p><Link className="btn ghost" href="/contact/">Plan a private viewing</Link></div></section>
    </>
  );
}

import { useState, useId } from 'react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const { siteData } = useSiteData();
  const id = useId();
  return <section id="faq" className="studio-section studio-faq">
    <div className="studio-container faq-layout">
      <div><p className="section-label">A little more clarity</p><h2 className="section-heading">Common{' '}<span className="faq-heading-line">questions<span className="accent-text">.</span></span></h2><div className="accent-rule" /><p className="muted">Everything you need to know about working with Yogesh AI Hub.</p><a href="#contact" className="text-link">Ask Yogesh directly<ArrowUpRight size={17} /></a></div>
      <div className="faq-list">{siteData.faqs.map((faq, i) => <div key={i} className={`faq-item ${open === i ? 'is-open' : ''}`}>
        <h3><button id={`${id}-question-${i}`} aria-expanded={open === i} aria-controls={`${id}-answer-${i}`} onClick={() => setOpen(open === i ? -1 : i)}><span className="faq-number">0{i + 1}</span><span>{faq.q}</span>{open === i ? <Minus size={18} /> : <Plus size={18} />}</button></h3>
        <div id={`${id}-answer-${i}`} role="region" aria-labelledby={`${id}-question-${i}`} hidden={open !== i}><p>{faq.a}</p></div>
      </div>)}</div>
    </div>
  </section>;
}

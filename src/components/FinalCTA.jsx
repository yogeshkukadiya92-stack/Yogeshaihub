import { ArrowUpRight, MessageCircle, Mail, MapPin, Phone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function FinalCTA() {
  const { siteData } = useSiteData();
  const c = siteData.contact;
  const cta = siteData.finalCta;
  const whatsappHref = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent('Hi Yogesh, I would like to discuss Business, Products or Academy.')}`;
  return <section id="contact" className="studio-contact">
    <svg className="contact-graphic" viewBox="0 0 300 300" fill="none" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx="150" cy="150" rx="130" ry="42" stroke="currentColor" transform={`rotate(${i * 20} 150 150)`} />)}</svg>
    <div className="studio-container">
      <div className="contact-top"><p className="section-label">Your next chapter starts here</p><ArrowUpRight size={52} strokeWidth={1} /></div>
      <div className="contact-layout"><h2>{cta.headline}</h2><div><p>{cta.subheadline}</p><div className="contact-buttons"><a href={c.calendly} target="_blank" rel="noreferrer" className="studio-button light">{cta.buttonPrimary}<ArrowUpRight size={18} /></a><a href={whatsappHref} target="_blank" rel="noreferrer" className="studio-button contact-outline"><MessageCircle size={17} />{cta.buttonSecondary}</a></div></div></div>
      <div className="contact-details"><a href={`mailto:${c.email}`}><Mail size={17} />{c.email}</a><a href={whatsappHref} target="_blank" rel="noreferrer"><Phone size={17} />{c.phone}</a><span><MapPin size={17} />{c.location}</span></div>
    </div>
  </section>;
}

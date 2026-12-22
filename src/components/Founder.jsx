import { ArrowUpRight, MessageCircle, Mail, MapPin } from 'lucide-react';
import founderPhoto from '../assets/founder-2.jpeg';
import { useSiteData } from '../context/SiteDataContext';

export default function Founder() {
  const { siteData } = useSiteData();
  const f = siteData.founder;
  const c = siteData.contact;
  const whatsappHref = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent('Hi Yogesh, I would like to discuss Business, Products or Academy.')}`;
  return <section id="founder" className="studio-section studio-founder">
    <div className="studio-container founder-layout">
      <div className="founder-portrait"><img src={f.imageUrl || founderPhoto} alt={f.name} loading="lazy" /><div className="portrait-caption"><span>{f.name}</span><span><MapPin size={13} />{c.location}</span></div></div>
      <div className="founder-copy">
        <p className="section-label">The person behind the hub</p>
        <h2 className="section-heading">Meet {f.name.split(' ')[0]}<span className="accent-text">.</span></h2>
        <div className="accent-rule" />
        <p className="founder-title">{f.title}</p>
        <p className="founder-bio">{f.bio}</p><p className="muted">{f.extendedBio}</p>
        <div className="founder-socials">
          <a href="https://about.me/yogeshpatel" target="_blank" rel="noreferrer">About.me<ArrowUpRight size={16} /></a>
          <a href="/yogeshpatel/">View profile<ArrowUpRight size={16} /></a>
          {f.linkedinUrl && <a href={f.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn<ArrowUpRight size={16} /></a>}
          <a href="https://www.instagram.com/yogesh_ai_hub/" target="_blank" rel="noreferrer">Instagram<ArrowUpRight size={16} /></a>
          <a href="https://www.youtube.com/@yogeshaihubofficial" target="_blank" rel="noreferrer">YouTube<ArrowUpRight size={16} /></a>
          <a href={whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={16} />WhatsApp</a>
          <a href={`mailto:${c.email}`}><Mail size={16} />Email</a>
        </div>
        <a className="text-link" href="#contact">Book a 1-on-1 with {f.name.split(' ')[0]}<ArrowUpRight size={18} /></a>
      </div>
    </div>
  </section>;
}

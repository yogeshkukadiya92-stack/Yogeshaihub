import { createElement } from 'react';
import { ArrowUpRight, ArrowRight, Code2, Layers, GraduationCap } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const pathways = [
  { number: '01', name: 'Business', description: 'Build with AI', href: '#business', Icon: Code2 },
  { number: '02', name: 'Products', description: 'Use AI', href: '#products', Icon: Layers },
  { number: '03', name: 'Academy', description: 'Learn AI', href: '#academy', Icon: GraduationCap },
];

export default function Hero() {
  const { siteData } = useSiteData();
  const h = siteData.hero;
  const defaultHeadline = h.headline === 'Build with AI. Use AI. Learn AI.';
  return <section id="hero" className="studio-hero">
    <div className="studio-container hero-layout">
      <div className="hero-copy">
        <h1>{defaultHeadline ? <>Build with AI.<br />Use AI.<br /><span>Learn AI.</span></> : h.headline}</h1>
        <div className="accent-rule" />
        <p>{h.description}</p>
        <div className="hero-buttons">
          <a className="studio-button primary" href="#contact">{h.ctaPrimary}<ArrowUpRight size={18} /></a>
          <a className="studio-button secondary" href="#departments">{h.ctaSecondary}<ArrowRight size={17} /></a>
        </div>
        <div className="hero-note"><span className="status-dot" />{h.trustText}</div>
      </div>
      {h.imageUrl ? <div className="hero-art custom-hero"><img src={h.imageUrl} alt="Yogesh AI Hub" /></div> : <div className="hero-art">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
        <span className="art-caption">YOGESH AI HUB</span>
        <div className="pathway-cards">{pathways.map(({ number, name, description, href, Icon }) => <a key={name} href={href} className={`pathway-card pathway-${number}`}>
          <div className="pathway-top"><span>{number}</span>{createElement(Icon, { size: 22, strokeWidth: 1.5 })}</div>
          <h2>{name}<ArrowUpRight size={22} /></h2>
          <p>{description}</p>
        </a>)}</div>
      </div>}
    </div>
    <div className="studio-container hero-bottom"><span>AI automation & software</span><span>Our own SaaS products</span><span>AI knowledge & education</span><a href="#departments" aria-label="Explore departments"><ArrowRight size={19} /></a></div>
  </section>;
}

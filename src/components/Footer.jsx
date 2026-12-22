import { ArrowUpRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function Footer() {
  const { siteData } = useSiteData();
  return <footer className="studio-footer"><div className="studio-container">
    <div className="footer-top"><div><a href="#hero" className="studio-wordmark"><span className="brand-symbol" aria-hidden="true" />{siteData.brand.name || 'Yogesh AI Hub'}<span className="brand-period">.</span></a><p>Yogesh AI Hub is a service of Coach For Life. Visit us at D-107, 2nd Floor, SNS Interio, next to CNG Pump, near Bhatar Cross Roads, Bhatar, Surat, Gujarat 395017.</p></div><div className="footer-links">{[['Business', '#business'], ['Products', '#products'], ['Academy', '#academy'], ['Our Work', '#portfolio'], ['About', '#founder'], ['Contact', '#contact'], ['Blog', '/blog/'], ['AI guides', '/guides/ai-enquiry-reply/'], ['AI coaching in Surat', '/ai-coaching-surat/'], ['Software development in Surat', '/software-development-surat/']].map(([name, href]) => <a key={name} href={href}>{name}<ArrowUpRight size={14} /></a>)}</div></div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} Yogesh AI Hub</p><p>Built with purpose. Based in Surat, India.</p><a href="#hero">Back to top<ArrowUpRight size={14} /></a></div>
  </div></footer>;
}

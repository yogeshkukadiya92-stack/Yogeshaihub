import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function Nav() {
  const { siteData } = useSiteData();
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="studio-header">
    <nav className="studio-container studio-nav" aria-label="Main navigation">
      <a className="studio-wordmark" href="#hero" onClick={() => setMenuOpen(false)}>
        {siteData.brand.logoUrl ? <img src={siteData.brand.logoUrl} alt="" /> : <span className="brand-symbol" aria-hidden="true" />}
        {siteData.brand.name || 'Yogesh AI Hub'}<span className="brand-period">.</span>
      </a>
      <div className="desktop-links">{siteData.navigation.map((link, i) => <a key={`${link.href}-${i}`} href={link.href}>{link.label}</a>)}</div>
      <a className="studio-button primary nav-contact" href="#contact">Contact Yogesh<ArrowUpRight size={16} /></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </nav>
    {menuOpen && <div className="mobile-navigation" id="mobile-navigation">{siteData.navigation.map((link, i) => <a key={`${link.href}-${i}`} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<ArrowUpRight size={18} /></a>)}<a href="#contact" onClick={() => setMenuOpen(false)}>Contact Yogesh<ArrowUpRight size={18} /></a></div>}
  </header>;
}

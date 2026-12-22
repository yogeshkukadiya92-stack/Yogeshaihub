import { createElement } from 'react';
import { motion as Motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Code2, Layers, GraduationCap } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const pathways = [
  { number: '01', name: 'Business', description: 'Custom software', href: '/software-development-surat/', Icon: Code2 },
  { number: '02', name: 'Products', description: 'Use AI', href: '#products', Icon: Layers },
  { number: '03', name: 'Academy', description: 'AI coaching', href: '/ai-coaching-surat/', Icon: GraduationCap },
];

export default function Hero() {
  const { siteData } = useSiteData();
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 100, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 100, damping: 22 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);
  const trackPointer = (event) => {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };
  const resetPointer = () => { pointerX.set(0); pointerY.set(0); };
  const h = siteData.hero;
  const defaultHeadline = h.headline === 'Build with AI. Use AI. Learn AI.';
  return <section id="hero" className="studio-hero">
    <div className="studio-container hero-layout">
      <Motion.div className="hero-copy" initial={reducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>
        <h1>{defaultHeadline ? <>Build with AI.<br />Use AI.<br /><span>Learn AI.</span></> : h.headline}</h1>
        <div className="accent-rule" />
        <p>{h.description}</p>
        <div className="hero-buttons">
          <a className="studio-button primary" href="#contact">{h.ctaPrimary}<ArrowUpRight size={18} /></a>
          <a className="studio-button secondary" href="#departments">{h.ctaSecondary}<ArrowRight size={17} /></a>
        </div>
        <div className="hero-note"><span className="status-dot" />{h.trustText}</div>
      </Motion.div>
      {h.imageUrl ? <div className="hero-art custom-hero"><img src={h.imageUrl} alt="Yogesh AI Hub" /></div> : <Motion.div className="hero-art" onPointerMove={trackPointer} onPointerLeave={resetPointer} style={reducedMotion ? undefined : { rotateX, rotateY, transformPerspective: 1100 }} initial={reducedMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>
        <svg className="orbital-graphic" viewBox="0 0 400 400" fill="none" aria-hidden="true">
          <circle cx="200" cy="200" r="172" stroke="currentColor" strokeDasharray="2 10" />
          <ellipse cx="200" cy="200" rx="100" ry="172" stroke="currentColor" />
          <ellipse cx="200" cy="200" rx="172" ry="60" stroke="currentColor" />
          <path d="M28 200h344M200 28v344" stroke="currentColor" />
          <circle cx="200" cy="28" r="5" fill="currentColor" /><circle cx="372" cy="200" r="4" fill="currentColor" />
        </svg>
        <div className="graphic-cross cross-one" aria-hidden="true" /><div className="graphic-cross cross-two" aria-hidden="true" />
        <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
        <span className="art-caption">YOGESH AI HUB</span>
        <div className="pathway-cards">{pathways.map(({ number, name, description, href, Icon }) => <a key={name} href={href} className={`pathway-card pathway-${number}`}>
          <div className="pathway-top"><span>{number}</span>{createElement(Icon, { size: 22, strokeWidth: 1.5 })}</div>
          <h2>{name}<ArrowUpRight size={22} /></h2>
          <p>{description}</p>
        </a>)}</div>
      </Motion.div>}
    </div>
    <div className="studio-container hero-bottom"><span>AI automation & software</span><span>Our own SaaS products</span><span>AI knowledge & education</span><a href="#departments" aria-label="Explore departments"><ArrowRight size={19} /></a></div>
  </section>;
}

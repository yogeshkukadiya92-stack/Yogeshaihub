import { createElement } from 'react';
import { ArrowRight, Code2, Layers, GraduationCap } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const departments = [
  { id: 'business', icon: Code2, name: 'Yogesh AI Hub Business', focus: 'AI automation & software', description: 'Custom solutions built for your business. Automate repetitive work, connect your systems and build software around the way your team works.', offerings: ['AI workflow automation', 'Custom software & AI tools', 'AI assistants & chatbots', 'Business system integrations'], cta: 'Discuss a Business Solution' },
  { id: 'products', icon: Layers, name: 'Yogesh AI Hub Products', focus: 'Our own SaaS products', description: 'The home of SaaS products owned and developed by Yogesh AI Hub. Explore software designed for ongoing use, with a product experience built around a specific need.', offerings: ['Our own software products', 'Product demos & access', 'Subscriptions & product updates', 'Product feedback & support'], cta: 'Enquire About Our Products' },
  { id: 'academy', icon: GraduationCap, name: 'Yogesh AI Hub Academy', focus: 'AI knowledge & education', description: 'Understand AI and put it into practice. Learn how AI tools work and how to apply them in your everyday work, business and projects.', offerings: ['AI fundamentals', 'Practical AI tool knowledge', 'AI automation learning', 'AI education for individuals & teams'], cta: 'Explore AI Learning' },
];

export default function Departments() {
  const { siteData } = useSiteData();
  return (
    <section id="departments" className="studio-departments studio-section">
      <div className="studio-container">
        <p className="section-label">Our three departments</p>
        <h2 className="section-heading departments-heading">One hub. Three ways to work with AI.</h2>
        <p className="section-intro">Choose the department that matches your goal: build a solution for your business, use our SaaS products, or learn AI.</p>
        <div className="department-grid">
          {departments.map(({ id, icon: Icon, name, focus, description, offerings, cta }, index) => (
            <article id={id} key={id} className="department-card">
              <div className="department-card-top">{createElement(Icon, { className: 'department-icon', strokeWidth: 1.4 })}<span className="department-number">0{index + 1}</span></div>
              <h3 className="department-title">{name.replace('Yogesh AI Hub ', '')}</h3>
              <p className="department-focus">{focus}</p>
              <p className="department-description">{description}</p>
              <ul className="department-offerings">
                {offerings.map(text => <li key={text} className="flex gap-3"><ArrowRight aria-hidden="true" size={14} />{text}</li>)}
              </ul>
              {id === 'business' && <a className="text-link" href="/software-development-surat/">Software developer in Surat →</a>}
              {id === 'academy' && <a className="text-link" href="/ai-coaching-surat/">AI coach in Surat →</a>}
              <a href={`https://wa.me/${siteData.contact.whatsapp}?text=${encodeURIComponent(`Hi Yogesh, I am interested in ${name}.`)}`} target="_blank" rel="noreferrer" className="department-link">{cta}<ArrowRight className="w-4 h-4 shrink-0" /></a>
            </article>
          ))}
        </div>
        {siteData.tools?.length > 0 && <div className="business-tools">
          <h3 className="text-xl text-white font-bold">Business tools & automations</h3>
          <p className="text-slate-400 text-sm mt-2">Tools created for business workflows by Yogesh AI Hub Business.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-6">{siteData.tools.map((tool, index) => <div key={`${tool.name}-${index}`}><h4 className="text-white font-semibold">{tool.name}</h4><p className="text-sm text-slate-400 mt-2">{tool.description || tool.desc}</p><a className="inline-block mt-4 text-sm text-indigo-300" href={`https://wa.me/${siteData.contact.whatsapp}?text=${encodeURIComponent(`Hi Yogesh, I would like to discuss ${tool.name}.`)}`} target="_blank" rel="noreferrer">Discuss this tool →</a></div>)}</div>
        </div>}
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ArrowRight, Search, CheckCircle2, ArrowUpRight, PanelsTopLeft } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { openSourceWork } from '../data/portfolio';

export default function Portfolio() {
  const { siteData } = useSiteData();
  const projects = siteData.portfolioProjects || [];
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const categories = [...new Set(projects.map(project => project.category))];
  const filtered = projects.filter(project => (category === 'All' || project.category === category) && `${project.name} ${project.description} ${project.features.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()));
  const shown = expanded || category !== 'All' || query.trim() ? filtered : filtered.slice(0, 6);
  const metrics = [
    { value: projects.length, label: 'Projects & workflows', detail: 'Apps, prototypes and reusable tools' },
    { value: categories.length, label: 'Areas of work', detail: 'From healthcare to business operations' },
    { value: projects.filter(project => /mobile|Android/i.test(project.stage)).length, label: 'Mobile projects', detail: 'Mobile experiences alongside web tools' },
  ];

  return <section id="portfolio" className="studio-portfolio studio-section">
    <div className="studio-container">
      <p className="section-label">Project portfolio</p>
      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-6 items-end">
        <h2 className="section-heading">See the work.<br /><span className="portfolio-heading-muted">Explore what I build.</span></h2>
        <p className="text-slate-400 leading-relaxed">Software for the workflows people use every day. Explore my work across healthcare, business, fitness and more, then ask me to walk you through a project.</p>
      </div>
      <div id="achievements" className="portfolio-metrics">
        <h3 className="text-white font-semibold mb-6 flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-indigo-300" />Achievements through building</h3>
        <div className="grid sm:grid-cols-3 gap-8">{metrics.map(metric => <div key={metric.label}><p className="text-4xl font-black text-white">{metric.value}<span className="text-indigo-300 text-sm font-medium ml-3">{metric.label}</span></p><p className="text-slate-400 text-sm mt-2">{metric.detail}</p></div>)}</div>
      </div>
      <div className="portfolio-controls">
        <label className="project-search relative block"><span className="sr-only">Search projects</span><Search aria-hidden="true" className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" /><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search a project or feature" className="w-full pl-11 pr-4 py-3 bg-[#0d1524] border border-white/15 rounded-xl text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400" /></label>
        <div className="flex flex-wrap gap-2" aria-label="Filter projects by area">{['All', ...categories].map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`px-4 py-2 rounded-full border text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-300 ${category === item ? 'bg-indigo-500/20 border-indigo-400/50 text-indigo-200' : 'border-white/10 text-slate-400 hover:text-white hover:border-white/30'}`}>{item}</button>)}</div>
      </div>
      <p role="status" className="text-sm text-slate-400 mt-6 mb-5">Showing {shown.length} of {filtered.length} projects</p>
      <div className="project-grid">{shown.map(project => <article key={project.id} className="project-card">
        <div className="flex justify-between items-start gap-3 text-xs mb-6"><span className="text-indigo-300 font-semibold">{project.category}</span><span className="text-slate-300 bg-white/5 px-2 py-1 rounded-md text-right">{project.stage}</span></div>
        <div className="project-mark" aria-hidden="true"><PanelsTopLeft size={27} strokeWidth={1.3} /><ArrowUpRight size={19} /></div><h3 className="text-xl text-white font-bold">{project.name}</h3><p className="text-sm text-slate-400 leading-relaxed mt-3">{project.description}</p>
        <ul className="flex flex-wrap gap-2 mt-5 mb-7">{project.features.map(feature => <li key={feature} className="text-xs text-slate-300 border border-white/10 rounded-md px-2 py-1">{feature}</li>)}</ul>
        <a href={`https://wa.me/${siteData.contact.whatsapp}?text=${encodeURIComponent(`Hi Yogesh, please walk me through ${project.name}. I would like to understand its features and current availability.`)}`} target="_blank" rel="noreferrer" className="mt-auto pt-4 border-t border-white/10 inline-flex items-center justify-between gap-2 text-sm text-indigo-200 hover:text-white">Request a walkthrough<ArrowRight className="w-4 h-4" /></a>
      </article>)}</div>
      {filtered.length === 0 && <p className="border border-white/10 rounded-xl p-8 text-slate-300">No matching projects. Try another search or choose All.</p>}
      {category === 'All' && !query.trim() && filtered.length > 6 && <button type="button" onClick={() => setExpanded(value => !value)} className="studio-button portfolio-more">{expanded ? 'Show featured projects' : `Explore all ${projects.length} projects`}</button>}
      <p className="text-slate-400 text-sm mt-7">The portfolio includes applications, MVPs and research workflows. Project labels describe the work available; contact me for current access and deployment details.</p>
      <details className="mt-10 border-t border-white/10 pt-6"><summary className="text-slate-300 cursor-pointer font-medium">Open-source customization & exploration</summary><div className="grid md:grid-cols-3 gap-6 mt-6">{openSourceWork.map(item => <div key={item.name}><h3 className="text-white font-semibold">{item.name}</h3><p className="text-sm text-slate-400 mt-2">{item.description}</p><p className="text-xs text-slate-500 mt-3">{item.credit}</p></div>)}</div></details>
    </div>
  </section>;
}

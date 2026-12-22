import { ArrowUpRight } from 'lucide-react';

const posts = Object.entries(import.meta.glob('../../posts/*.json', { eager: true, import: 'default' }))
  .map(([file, post]) => ({ ...post, slug: file.split('/').pop().replace(/\.json$/, '') }))
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 2);

export default function LatestPosts() {
  if (!posts.length) return null;
  return (
    <section className="studio-container home-blog" aria-labelledby="blog-heading">
      <div className="home-blog-heading">
        <h2 id="blog-heading" className="section-heading">Latest from the blog<span className="accent-text">.</span></h2>
        <a href="/blog/">View all posts <ArrowUpRight size={18} /></a>
      </div>
      <div className="home-blog-list">
        {posts.map(({slug, title, summary, date, topic}) => (
          <a key={slug} className="home-blog-post" href={`/blog/${slug}/`}>
            <div>{topic === 'ai' ? 'AI coaching' : 'Software development'} · <time dateTime={date}>{new Date(date).toLocaleDateString('en-GB', {day:'numeric', month:'short', year:'numeric',timeZone:'Asia/Kolkata'})}</time></div>
            <h3 lang="gu">{title}</h3>
            <p lang="gu">{summary}</p>
            <span lang="gu">લેખ વાંચો <ArrowUpRight size={17} /></span>
          </a>
        ))}
      </div>
    </section>
  );
}

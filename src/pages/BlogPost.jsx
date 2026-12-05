import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { POSTS, thumb } from "../data.js";
import Reveal from "../components/Reveal.jsx";
import { PostCard } from "../components/Cards.jsx";
import { GuestCTA, PageHero } from "../components/Sections.jsx";
import NotFound from "./NotFound.jsx";

export default function BlogPost() {
  const { slug } = useParams();
  const post = POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    if (post) document.title = `${post.title} | AKA Podcast`;
  }, [post]);

  if (!post) return <NotFound />;
  const more = POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`${post.category} · ${post.read}`}
        title={post.title}
        lead={post.excerpt}
        crumbs={[{ label: "Blog", to: "/blog" }, { label: post.category }]}
      />

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="container article">
          <Reveal className="article-cover">
            <img src={thumb(post.cover, "maxresdefault")} alt="" />
          </Reveal>
          <div className="prose">
            {post.body.map((b, i) =>
              b.h ? <h2 key={i}>{b.h}</h2>
              : b.quote ? <blockquote key={i}>“{b.quote}”</blockquote>
              : <p key={i}>{b.p}</p>
            )}
          </div>
          <div className="article-foot">
            <span>Written by <b>Team AKA</b></span>
            <Link to="/blog" className="link-arrow">← Back to all stories</Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <Reveal className="section-head"><div><span className="eyebrow">Keep Reading</span><h2 className="h-lg" style={{ marginTop: 14 }}>More <span className="gold">Stories</span></h2></div></Reveal>
          <div className="ep-grid">
            {more.map((p, i) => <Reveal key={p.slug} delay={i + 1}><PostCard post={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section"><div className="container"><GuestCTA /></div></section>
    </>
  );
}

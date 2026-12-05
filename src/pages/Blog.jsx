import { useState } from "react";
import { Link } from "react-router-dom";
import { POSTS, thumb } from "../data.js";
import Reveal from "../components/Reveal.jsx";
import { PostCard } from "../components/Cards.jsx";
import { PageHero, SubscribeBox } from "../components/Sections.jsx";

export default function Blog() {
  const cats = ["All", ...new Set(POSTS.map((p) => p.category))];
  const [cat, setCat] = useState("All");
  const [featured, ...others] = POSTS;
  const list = cat === "All" ? others : POSTS.filter((p) => p.category === cat);

  return (
    <>
      <PageHero
        eyebrow="Blog & Stories"
        title={<>Stories <span className="brush">Beyond</span> the Mic</>}
        lead="Behind-the-scenes notes, lessons from our guests and reflections on the creative culture we love."
        crumbs={[{ label: "Blog" }]}
      />

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          {cat === "All" && (
            <Reveal className="featured-post">
              <Link to={`/blog/${featured.slug}`} className="post-cover">
                <img src={thumb(featured.cover, "maxresdefault")} alt="" />
                <span className="tag">Featured</span>
              </Link>
              <div>
                <small style={{ color: "var(--gold)", letterSpacing: ".15em", textTransform: "uppercase", fontWeight: 600, fontSize: ".78rem" }}>{featured.category} · {featured.read}</small>
                <h2 className="h-md" style={{ margin: "14px 0 16px" }}><Link to={`/blog/${featured.slug}`}>{featured.title}</Link></h2>
                <p style={{ color: "var(--muted)", marginBottom: 24 }}>{featured.excerpt}</p>
                <Link to={`/blog/${featured.slug}`} className="btn btn--gold">Read the Story</Link>
              </div>
            </Reveal>
          )}

          <div className="chips" style={{ margin: "50px 0 34px" }}>
            {cats.map((c) => (
              <button key={c} className={`chip ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>

          <div className="ep-grid">
            {list.map((p, i) => <Reveal key={p.slug} delay={(i % 3) + 1}><PostCard post={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ paddingBottom: 60 }}><div className="container"><SubscribeBox /></div></section>
    </>
  );
}

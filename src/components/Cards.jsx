import { Link } from "react-router-dom";
import { CATEGORIES, thumb } from "../data.js";
import { PlayIcon } from "./Icons.jsx";
import { usePlayer } from "./Player.jsx";

export const initials = (name) =>
  name.replace(/\(.*?\)/g, "").replace(/&/g, " ").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export function VideoThumb({ id, title, duration, quality = "maxresdefault", small = false, vertical = false }) {
  const play = usePlayer();
  return (
    <button className={`vthumb ${small ? "sm" : ""}`} onClick={() => play({ id, title, vertical })} aria-label={`Play: ${title}`}>
      <img
        src={thumb(id, quality)}
        alt={title}
        loading="lazy"
        onError={(e) => { if (!e.currentTarget.src.includes("hqdefault")) e.currentTarget.src = thumb(id); }}
      />
      <span className="play"><PlayIcon /></span>
      {duration && <span className="duration">{duration}</span>}
    </button>
  );
}

export function EpisodeCard({ ep }) {
  return (
    <article className="ep-card">
      <VideoThumb id={ep.id} title={ep.title} duration={ep.duration} small />
      <div className="ep-body">
        <div className="ep-meta">
          <span>Episode {String(ep.ep).padStart(2, "0")}</span>
          <span>{CATEGORIES[ep.category]}</span>
        </div>
        <h3><Link to={`/episodes/${ep.slug}`}>{ep.title}</Link></h3>
        <p>{ep.desc}</p>
        <div className="ep-guest">
          <span className="avatar">{initials(ep.guest)}</span>
          <span>{ep.guest}</span>
          <Link to={`/episodes/${ep.slug}`} className="link-arrow" style={{ marginLeft: "auto", fontSize: ".85rem" }}>Details →</Link>
        </div>
      </div>
    </article>
  );
}

export function ShortCard({ s }) {
  const play = usePlayer();
  return (
    <button className="short" onClick={() => play({ id: s.id, title: s.title, vertical: true })} aria-label={`Play: ${s.title}`}>
      <img src={thumb(s.id, "hq720")} alt={s.title} loading="lazy" onError={(e) => (e.currentTarget.src = thumb(s.id))} />
      <span className="play"><PlayIcon /></span>
      <span className="short-info">
        <small>SHORT · {s.duration}</small>
        <br />
        {s.title}
      </span>
    </button>
  );
}

export function PostCard({ post }) {
  return (
    <article className="post-card">
      <Link to={`/blog/${post.slug}`} className="post-cover">
        <img src={thumb(post.cover, "maxresdefault")} alt="" loading="lazy" onError={(e) => (e.currentTarget.src = thumb(post.cover))} />
        <span className="tag">{post.category}</span>
      </Link>
      <div className="post-body">
        <small>{post.read}</small>
        <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
        <p>{post.excerpt}</p>
        <Link to={`/blog/${post.slug}`} className="link-arrow">Read story →</Link>
      </div>
    </article>
  );
}

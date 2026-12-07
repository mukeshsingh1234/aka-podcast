import { useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, CHANNEL, CONTACT } from "../data.js";
import { useVideo } from "../context.jsx";
import { LOGO, cx, imgFallback, initials, pad, yt } from "../lib.js";
import { Counter, Reveal, Split, Brush, useInView } from "./anim.jsx";

/* ---------- icons ---------- */
export const PlayIcon = () => <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>;
export const YtIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6z" /></svg>
);
export const SearchIcon = () => <svg viewBox="0 0 24 24" fill="none" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>;

/* ---------- layout helpers ---------- */
export const Section = ({ alt, tight, style, id, children }) => (
  <section id={id} className={cx(tight ? "section--tight" : "section", alt && "section--alt")} style={style}>
    <div className="container">{children}</div>
  </section>
);

export const Glare = () => <span className="glare" />;

export function SectionHead({ eyebrow, title, lead, center, side }) {
  return (
    <div className={center ? "center" : "section-head"} style={center ? { marginBottom: 56 } : undefined}>
      <div>
        <Reveal as="span" className="eyebrow">{eyebrow}</Reveal>
        <Split as="h2" className="h-lg" style={{ marginTop: 14 }}>{title}</Split>
        {lead && <Reveal as="p" d={2} className="lead" style={{ marginTop: 16 }}>{lead}</Reveal>}
      </div>
      {side && <Reveal d={3}>{side}</Reveal>}
    </div>
  );
}

export function PageHero({ eyebrow, title, lead, crumbs = [], bg }) {
  return (
    <section className="page-hero">
      {bg && <div className="bg-word" data-speed="-0.2" aria-hidden="true">{bg}</div>}
      <div className="container">
        <Reveal as="span" className="eyebrow">{eyebrow}</Reveal>
        <Split as="h1" className="h-xl">{title}</Split>
        {lead && <Reveal as="p" d={3} className="lead">{lead}</Reveal>}
        <Reveal d={4} className="crumbs">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}> / {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}</span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Checks({ items }) {
  const [ref, inView] = useInView();
  return (
    <ul ref={ref} className={cx("checks", inView && "in")}>
      {items.map((t, i) => <li key={t} style={{ "--i": i }}>{t}</li>)}
    </ul>
  );
}

/* ---------- media ---------- */
export function VThumb({ id, title, duration, small, vertical, q = "maxresdefault" }) {
  const open = useVideo();
  return (
    <button className={cx("vthumb", small && "sm")} onClick={() => open({ id, title, vertical })} data-cursor="PLAY" aria-label={`Play: ${title}`}>
      <img src={yt(id, q)} alt={title} loading="lazy" onError={imgFallback(id)} />
      <span className="play"><PlayIcon /></span>
      {duration && <span className="duration">{duration}</span>}
    </button>
  );
}

export function EpCard({ ep }) {
  return (
    <article className="ep-card tilt spot">
      <Glare />
      <VThumb id={ep.id} title={ep.title} duration={ep.duration} small />
      <div className="ep-body">
        <div className="ep-meta"><span>Episode {pad(ep.ep)}</span><span>{CATEGORIES[ep.category]}</span></div>
        <h3><Link to={`/episodes/${ep.slug}`}>{ep.title}</Link></h3>
        <p>{ep.desc}</p>
        <div className="ep-guest">
          <span className="avatar">{initials(ep.guest)}</span><span>{ep.guest}</span>
          <Link to={`/episodes/${ep.slug}`} className="link-arrow" style={{ marginLeft: "auto", fontSize: ".85rem" }}>Details →</Link>
        </div>
      </div>
    </article>
  );
}

export function ShortCard({ s }) {
  const open = useVideo();
  return (
    <button className="short" onClick={() => open({ id: s.id, title: s.title, vertical: true })} data-cursor="PLAY" aria-label={`Play: ${s.title}`}>
      <img src={yt(s.id, "hq720")} alt={s.title} loading="lazy" onError={imgFallback(s.id)} />
      <span className="play"><PlayIcon /></span>
      <span className="short-info"><small>SHORT · {s.duration}</small><br />{s.title}</span>
    </button>
  );
}

export function PostCard({ post }) {
  return (
    <article className="post-card tilt spot">
      <Glare />
      <Link to={`/blog/${post.slug}`} className="post-cover" data-cursor="READ">
        <img src={yt(post.cover, "maxresdefault")} alt="" loading="lazy" onError={imgFallback(post.cover)} />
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

export function FCards({ items, numbered, cols = 3 }) {
  return (
    <div className={`cards-${cols}`}>
      {items.map((it, i) => (
        <Reveal key={it.title} d={(i % cols) + 1}>
          <div className="f-card tilt spot" style={{ height: "100%" }}>
            <Glare />
            {numbered && <span className="num">{pad(i + 1)}</span>}
            <div className="f-icon">{it.icon}</div>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Stats({ items }) {
  return (
    <Reveal v="scale" className="stats">
      {items.map((s) => (
        <div className="stat" key={s.label}>
          <strong>{s.raw ?? <Counter to={s.n} suffix={s.suffix} />}</strong>
          <span>{s.label}</span>
        </div>
      ))}
    </Reveal>
  );
}

export function Faq({ items, openFirst = true }) {
  const [open, setOpen] = useState(openFirst ? 0 : -1);
  return (
    <div className="faq">
      {items.map((f, i) => (
        <Reveal key={f.q} className={cx("faq-item", open === i && "open")}>
          <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {f.q} <i />
          </button>
          <div className="faq-a"><div><p>{f.a}</p></div></div>
        </Reveal>
      ))}
    </div>
  );
}

export const SubscribeBox = () => (
  <Reveal v="scale" className="subscribe-box">
    <div>
      <h2>Never miss a story! <span className="bell">🔔</span></h2>
      <p>Subscribe on YouTube and hit the bell icon. You'll be the first to know when a new episode goes live.</p>
    </div>
    <a href={CHANNEL.subscribe} target="_blank" rel="noopener" className="btn btn--dark magnetic"><YtIcon /> Subscribe Now</a>
  </Reveal>
);

export function Cta({ eyebrow = "Atithi Kab Aaoge?", title, text, buttons, style }) {
  return (
    <Reveal v="scale" className="cta" style={style}>
      <span className="eyebrow">{eyebrow}</span>
      <Split as="h2" className="h-lg">{title ?? <>Your Story Deserves <Brush>to Be Heard</Brush></>}</Split>
      <p>{text ?? "Are you a creator, artist, entrepreneur or changemaker? Or do you know someone whose story the world needs to hear? The AKA chair is waiting for you."}</p>
      <div className="btns">
        {buttons ?? (
          <>
            <Link to="/be-a-guest" className="btn btn--gold magnetic">Apply to Be a Guest</Link>
            <Link to="/be-a-guest" className="btn btn--ghost magnetic">Recommend Someone</Link>
          </>
        )}
      </div>
    </Reveal>
  );
}

let badgeId = 0;
export function SplitMedia({ alt }) {
  const [id] = useState(() => `sb${++badgeId}`);
  return (
    <Reveal v="left" className="split-media">
      <img src={LOGO} alt={alt} />
      <span className="frame" />
      <div className="spin-badge" aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <defs><path id={id} d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
          <text><textPath href={`#${id}`} textLength="272" lengthAdjust="spacing">ATITHI KAB AAOGE ✦ CHAI PE CHARCHA ✦ </textPath></text>
        </svg>
        <b>☕</b>
      </div>
    </Reveal>
  );
}

export function Socials() {
  const list = [{ href: CHANNEL.url, icon: <YtIcon />, label: "YouTube" }, CONTACT.instagram, CONTACT.facebook, CONTACT.whatsapp, CONTACT.email].filter(Boolean);
  return (
    <div className="socials">
      {list.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="magnetic">{s.icon}</a>
      ))}
    </div>
  );
}

export const Brand = () => (
  <Link to="/" className="brand" aria-label="AKA Podcast home">
    <img src={LOGO} alt="AKA Podcast logo" />
    <div className="brand-text"><strong>A<span>K</span>A Podcast</strong><small>Atithi Kab Aaoge</small></div>
  </Link>
);

import { useState } from "react";
import { Link } from "react-router-dom";
import { CHANNEL } from "../data.js";
import { YouTubeIcon } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

export function SectionHead({ eyebrow, title, lead, center, children }) {
  return (
    <Reveal className={center ? "center" : "section-head"} style={center ? { marginBottom: 50 } : undefined}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="h-lg" style={{ marginTop: 14 }}>{title}</h2>
        {lead && <p className="lead" style={{ marginTop: 16 }}>{lead}</p>}
      </div>
      {children}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, lead, crumbs = [] }) {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="h-xl">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        <div className="crumbs">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}> / {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const words = ["Every Conversation Holds a Story", "Raw & Real Conversations", "Creators", "Artists", "Entrepreneurs", "Changemakers", "Atithi Kab Aaoge?"];
  const row = [...words, ...words];
  return (
    <div style={{ overflow: "hidden", padding: "30px 0" }}>
      <div className="marquee">
        <div className="marquee-track">
          {row.map((w, i) => <span key={i}>{w}</span>)}
        </div>
      </div>
    </div>
  );
}

export function FAQ({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((f, i) => (
        <Reveal key={f.q} className={`faq-item ${open === i ? "open" : ""}`}>
          <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            {f.q} <i />
          </button>
          <div className="faq-a" style={{ maxHeight: open === i ? 400 : 0 }}>
            <p>{f.a}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function SubscribeBox() {
  return (
    <Reveal className="subscribe-box">
      <div>
        <h2>Never miss a story!</h2>
        <p>Subscribe on YouTube and hit the bell icon. You'll be the first to know when a new episode goes live.</p>
      </div>
      <a href={CHANNEL.subscribe} target="_blank" rel="noopener" className="btn btn--dark">
        <YouTubeIcon /> Subscribe Now
      </a>
    </Reveal>
  );
}

export function GuestCTA() {
  return (
    <Reveal className="cta">
      <span className="eyebrow">Atithi Kab Aaoge?</span>
      <h2 className="h-lg">Your Story Deserves <span className="brush">to Be Heard</span></h2>
      <p>
        Are you a creator, artist, entrepreneur or changemaker? Or do you know someone whose story the world needs to hear?
        The AKA chair is waiting for you.
      </p>
      <div className="btns">
        <Link to="/be-a-guest" className="btn btn--gold">Apply to Be a Guest</Link>
        <Link to="/be-a-guest" className="btn btn--ghost">Recommend Someone</Link>
      </div>
    </Reveal>
  );
}

export function Feature({ icon, title, text, num }) {
  return (
    <>
      {num && <span className="num">{num}</span>}
      <div className="f-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </>
  );
}

import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CHANNEL } from "../data.js";
import { LOGO } from "../data.js";
import { YouTubeIcon } from "./Icons.jsx";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/episodes", label: "Episodes" },
  { to: "/guests", label: "Guests" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
];

const MORE = [
  { to: "/shorts", label: "Shorts & Highlights", hint: "Best moments in 60 seconds" },
  { to: "/be-a-guest", label: "Be a Guest", hint: "Share your story with us" },
  { to: "/partner", label: "Partner With Us", hint: "Sponsorships & collaborations" },
  { to: "/faq", label: "FAQ", hint: "Answers to common questions" },
  { to: "/contact", label: "Contact", hint: "Say hello to the team" },
];

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="AKA Podcast home">
      <img src={LOGO} alt="AKA Podcast logo" />
      <div className="brand-text">
        <strong>A<span>K</span>A Podcast</strong>
        <small>Atithi Kab Aaoge</small>
      </div>
    </Link>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const moreActive = MORE.some((m) => pathname.startsWith(m.to));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { document.body.classList.toggle("no-scroll", open); }, [open]);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""} ${open ? "menu-open" : ""}`}>
      <div className="container nav">
        <Brand />
        <ul className="nav-links">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === "/"}>{l.label}</NavLink>
            </li>
          ))}
          <li className="has-drop">
            <button className={`drop-toggle ${moreActive ? "active" : ""}`} aria-haspopup="true">
              More <span className="caret">▾</span>
            </button>
            <div className="dropdown">
              {MORE.map((m) => (
                <NavLink key={m.to} to={m.to}>
                  <b>{m.label}</b>
                  <small>{m.hint}</small>
                </NavLink>
              ))}
            </div>
          </li>
          {MORE.map((m) => (
            <li key={m.to} className="mobile-only"><NavLink to={m.to}>{m.label}</NavLink></li>
          ))}
        </ul>
        <div className="nav-cta">
          <Link to="/be-a-guest" className="btn btn--ghost btn--sm">Be a Guest</Link>
          <a href={CHANNEL.subscribe} target="_blank" rel="noopener" className="btn btn--gold btn--sm">
            <YouTubeIcon /> Subscribe
          </a>
          <button className="burger" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

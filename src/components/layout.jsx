import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CHANNEL, CONTACT, EPISODES } from "../data.js";
import { useToast } from "../context.jsx";
import { FINE_POINTER, LOGO, REDUCED, cx, lerp } from "../lib.js";
import { useScrollFrame } from "./anim.jsx";
import { Brand, Socials, YtIcon } from "./ui.jsx";

const NAV = [
  { to: "/", label: "Home" }, { to: "/episodes", label: "Episodes" }, { to: "/guests", label: "Guests" },
  { to: "/blog", label: "Blog" }, { to: "/about#about", label: "About" }, // About Us page, smooth-scrolls to the "Meet the Team" section
];
const MORE = [
  { to: "/shorts", label: "Shorts & Highlights", hint: "Best moments in 60 seconds" },
  { to: "/be-a-guest", label: "Be a Guest", hint: "Share your story with us" },
  { to: "/partner", label: "Partner With Us", hint: "Sponsorships & collaborations" },
  { to: "/faq", label: "FAQ", hint: "Answers to common questions" },
  { to: "/contact", label: "Contact", hint: "Say hello to the team" },
];

// hover "roll" effect: the clip wrapper hides the duplicate gold text until hover
const Roll = ({ text }) => <span className="roll-clip"><span className="roll" data-text={text}>{text}</span></span>;

/* ---------- Header ---------- */
export function Header() {
  const { pathname, hash } = useLocation();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useScrollFrame(() => {
    const y = window.scrollY;
    setScrolled(y > 30);
    setHidden(y > last.current && y > 400);
    last.current = y;
  });
  useEffect(() => setMenu(false), [pathname, hash]);
  useEffect(() => { document.body.classList.toggle("no-scroll", menu); }, [menu]);

  const moreActive = MORE.some((m) => pathname.startsWith(m.to));
  return (
    <header className={cx("header", scrolled && "scrolled", hidden && !menu && "hide", menu && "menu-open")}>
      <div className="container nav">
        <Brand />
        <ul className="nav-links">
          {NAV.map((n) => (
            <li key={n.to}>
              {n.to.includes("#") ? (
                <Link to={n.to} className={cx(pathname === n.to.split("#")[0] && "active")}><Roll text={n.label} /></Link>
              ) : (
                <NavLink to={n.to} end={n.to === "/"} className={({ isActive }) => cx(isActive && !(n.to === "/" && hash) && "active")}><Roll text={n.label} /></NavLink>
              )}
            </li>
          ))}
          <li className="has-drop">
            <button className={cx("drop-toggle", moreActive && "active")} aria-haspopup="true"><Roll text="More" /> <span className="caret">▾</span></button>
            <div className="dropdown">
              {MORE.map((n) => <NavLink key={n.to} to={n.to}><b>{n.label}</b><small>{n.hint}</small></NavLink>)}
            </div>
          </li>
          {MORE.map((n) => <li key={n.to} className="mobile-only"><NavLink to={n.to}>{n.label}</NavLink></li>)}
          <li className="mobile-only mobile-cta">
            <a href={CHANNEL.subscribe} target="_blank" rel="noopener" className="btn btn--gold"><YtIcon /> Subscribe on YouTube</a>
          </li>
        </ul>
        <div className="nav-cta">
          <Link to="/be-a-guest" className="btn btn--ghost btn--sm magnetic">Be a Guest</Link>
          <a href={CHANNEL.subscribe} target="_blank" rel="noopener" className="btn btn--gold btn--sm magnetic"><YtIcon /> Subscribe</a>
          <button className="burger" onClick={() => setMenu((m) => !m)} aria-label="Menu" aria-expanded={menu}><span /></button>
        </div>
      </div>
    </header>
  );
}

/* ---------- Footer ---------- */
function Newsletter() {
  const [email, setEmail] = useState("");
  const toast = useToast();
  const submit = (e) => {
    e.preventDefault();
    toast("Thanks! For now, subscribe on YouTube to get notified of every new episode. 🎙️");
    window.open(CHANNEL.subscribe, "_blank");
    setEmail("");
  };
  return (
    <form className="mini-form" onSubmit={submit}>
      <input type="email" required placeholder="Your email" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button className="btn btn--gold btn--sm">Join</button>
    </form>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>Raw and real conversations with creators, entrepreneurs, artists and changemakers. Because every guest has a story worth hearing.</p>
            <Socials />
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/episodes">All Episodes</Link></li><li><Link to="/guests">Our Guests</Link></li>
              <li><Link to="/shorts">Shorts</Link></li><li><Link to="/blog">Blog & Stories</Link></li><li><Link to="/about">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Latest Episodes</h4>
            <ul>{EPISODES.slice(0, 5).map((e) => <li key={e.id}><Link to={`/episodes/${e.slug}`}>{e.guest}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Get Involved</h4>
            <ul>
              <li><Link to="/be-a-guest">Be a Guest</Link></li><li><Link to="/partner">Partner With Us</Link></li>
              <li><Link to="/faq">FAQ</Link></li><li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Stay Updated</h4>
            <p style={{ margin: "0 0 16px" }}>Get notified when a new story goes live.</p>
            <Newsletter />
            <p style={{ margin: "16px 0 0", fontSize: ".85rem" }}>📍 {CONTACT.location}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} AKA (Atithi Kab Aaoge) Podcast. All rights reserved. · <Link to="/privacy">Privacy Policy</Link></span>
          <span>Every Conversation Holds <b>a Story</b> 🎙️</span>
        </div>
        <div className="footer-credit">
          Developed by{" "}
          <a href="https://mukeshsingh1234.github.io/" target="_blank" rel="noopener">Mukesh Singh</a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Intro loader ---------- */
export function Loader({ onDone }) {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    let raf;
    const timers = [];
    const finish = () => {
      setDone(true);
      document.body.classList.remove("is-loading");
      timers.push(setTimeout(onDone, 350), setTimeout(() => setGone(true), 1500));
    };
    if (REDUCED) { setN(100); finish(); return () => timers.forEach(clearTimeout); }
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / 1500, 1);
      setN(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
      else timers.push(setTimeout(finish, 200));
    };
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); timers.forEach(clearTimeout); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (gone) return null;
  return (
    <div className={cx("loader", done && "done")} aria-hidden="true">
      <div className="loader-panel top" />
      <div className="loader-panel bottom" />
      <div className="loader-inner">
        <div className="loader-word"><span>A</span><span className="k">K</span><span>A</span></div>
        <div className="loader-sub">Atithi Kab Aaoge</div>
        <div className="loader-bar"><i style={{ width: `${n}%` }} /></div>
        <div className="loader-count">{n}%</div>
      </div>
    </div>
  );
}

/* ---------- Page-transition curtain ---------- */
export const Curtain = ({ stage }) => (
  <div className={cx("curtain", stage === "in" && "in", stage === "out" && "out")} aria-hidden="true">
    <div className="curtain-layer l1" />
    <div className="curtain-layer l2"><img src={LOGO} alt="" /></div>
  </div>
);

/* ---------- Scroll progress bar + back-to-top ring ---------- */
export function ScrollUI() {
  const bar = useRef(null), ring = useRef(null);
  const [show, setShow] = useState(false);
  useScrollFrame(() => {
    const y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? y / max : 0;
    bar.current.style.transform = `scaleX(${p})`;
    ring.current.style.strokeDashoffset = 132 - 132 * p;
    setShow(y > 600);
  });
  return (
    <>
      <div className="progress" ref={bar} />
      <button className={cx("to-top", show && "show")} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">
        <svg className="ring" viewBox="0 0 48 48"><circle ref={ring} cx="24" cy="24" r="21" /></svg>
        <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </>
  );
}

/* ---------- Custom cursor ---------- */
export function Cursor() {
  const dot = useRef(null), ring = useRef(null);
  const [label, setLabel] = useState("");
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (!FINE_POINTER || REDUCED) return;
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf;
    const move = (e) => { x = e.clientX; y = e.clientY; document.body.classList.add("has-cursor"); };
    const leave = () => document.body.classList.remove("has-cursor");
    const over = (e) => {
      const lab = e.target.closest("[data-cursor]");
      setLabel(lab ? lab.dataset.cursor : "");
      setHover(!lab && !!e.target.closest("a, button, input, textarea, select, label, .chip"));
    };
    const loop = () => {
      rx = lerp(rx, x, 0.18); ry = lerp(ry, y, 0.18);
      dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseover", over);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseover", over);
    };
  }, []);
  return (
    <>
      <div className={cx("cursor-dot", label && "hide")} ref={dot} aria-hidden="true" />
      <div className={cx("cursor-ring", hover && "hover", label && "label")} ref={ring} aria-hidden="true"><span>{label}</span></div>
    </>
  );
}

/* ---------- 3D tilt, spotlight borders & magnetic buttons (event delegation) ---------- */
export function usePointerFx() {
  useEffect(() => {
    if (!FINE_POINTER || REDUCED) return;
    let tiltEl = null, magEl = null;
    const onMove = (e) => {
      const spot = e.target.closest(".spot");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      const t = e.target.closest(".tilt");
      if (t !== tiltEl) { if (tiltEl) tiltEl.style.transform = ""; tiltEl = t; }
      if (t) {
        const r = t.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        t.style.transform = `perspective(1000px) rotateX(${(0.5 - py) * 8}deg) rotateY(${(px - 0.5) * 10}deg) translateY(-6px)`;
        t.style.setProperty("--gx", `${px * 100}%`);
        t.style.setProperty("--gy", `${py * 100}%`);
      }
      const m = e.target.closest(".magnetic");
      if (m !== magEl) { if (magEl) magEl.style.transform = ""; magEl = m; }
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.25}px, ${(e.clientY - (r.top + r.height / 2)) * 0.35}px)`;
      }
    };
    document.addEventListener("mousemove", onMove, { passive: true });
    return () => document.removeEventListener("mousemove", onMove);
  }, []);
}

/* ---------- scroll parallax for any [data-speed] element on the page ---------- */
export function useParallax(key) {
  useScrollFrame(() => {
    if (REDUCED) return;
    const vh = window.innerHeight;
    document.querySelectorAll("[data-speed]").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const c = r.top + r.height / 2 - vh / 2;
      const base = el.classList.contains("hero-bgword") ? "translate(-50%, -50%) " : el.classList.contains("bg-word") ? "translateY(-50%) " : "";
      el.style.transform = `${base}translate3d(0, ${-c * +el.dataset.speed}px, 0)`;
    });
  }, [key]);
}

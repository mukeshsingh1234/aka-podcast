import { Children, Fragment, cloneElement, isValidElement, useEffect, useRef, useState } from "react";
import { useReady } from "../context.jsx";
import { REDUCED, clamp, cx, lerp } from "../lib.js";

/* ---------- hooks ---------- */

/** true once the element has scrolled into view (only after the intro loader is done) */
export function useInView(opts = { threshold: 0.12, rootMargin: "0px 0px -50px 0px" }) {
  const ref = useRef(null);
  const ready = useReady();
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ready || inView || !ref.current) return;
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { setInView(true); io.disconnect(); }
    }, opts);
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ready, inView]); // eslint-disable-line react-hooks/exhaustive-deps
  return [ref, inView];
}

/** run fn on every scroll / resize frame (rAF-throttled) */
export function useScrollFrame(fn, deps = []) {
  useEffect(() => {
    let ticking = false;
    const run = () => { ticking = false; fn(); };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    fn();
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}

/* ---------- Reveal: fade / slide / scale / blur / clip in on scroll ---------- */
export function Reveal({ as: Tag = "div", v, d, className, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={cx("reveal", v && `r-${v}`, d && `d${d}`, inView && "in", className)} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------- Brush: gold marker font; animates as one unit inside <Split> ---------- */
export const Brush = ({ children, shine }) => (
  <span className="brush">{shine ? <span className="shine">{children}</span> : children}</span>
);

/* ---------- Split: headings whose words rise in one by one ---------- */
export function Split({ as: Tag = "h2", className, children, ...rest }) {
  const [ref, inView] = useInView();
  let i = 0;
  const word = (content, key) => (
    <span className="w" key={key}><span style={{ "--i": i++ }}>{content}</span></span>
  );
  const walk = (node) => {
    if (typeof node === "string" || typeof node === "number") {
      return String(node).split(/(\s+)/).map((p, k) => (!p ? null : /^\s+$/.test(p) ? " " : word(p, `w${i}-${k}`)));
    }
    if (Array.isArray(node)) return node.map((n, k) => <Fragment key={k}>{walk(n)}</Fragment>);
    if (isValidElement(node)) {
      if (node.type === "br") return node;
      if (node.type === Brush) return word(node, `b${i}`);
      return cloneElement(node, {}, ...Children.toArray(node.props.children).map((c, k) => <Fragment key={k}>{walk(c)}</Fragment>));
    }
    return node;
  };
  return (
    <Tag ref={ref} className={cx("split", inView && "in", className)} {...rest}>
      {walk(children)}
    </Tag>
  );
}

/* ---------- Counter ---------- */
export function Counter({ to, suffix = "" }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (REDUCED) { setN(to); return; }
    let raf;
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / 1800, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/* ---------- Typed rotating word ---------- */
export function Typed({ words }) {
  const [txt, setTxt] = useState(words[0]);
  useEffect(() => {
    if (REDUCED) return;
    let wi = 0, cur = words[0], phase = "hold", timer;
    const tick = () => {
      let delay = 80;
      if (phase === "hold") { phase = "del"; delay = 1700; }
      else if (phase === "del") {
        cur = cur.slice(0, -1); delay = 40;
        if (!cur) { phase = "type"; wi = (wi + 1) % words.length; delay = 250; }
      } else {
        cur = words[wi].slice(0, cur.length + 1);
        if (cur === words[wi]) phase = "hold";
      }
      setTxt(cur);
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 2600);
    return () => clearTimeout(timer);
  }, [words]);
  return <span className="typed">{txt}</span>;
}

export const Wave = ({ bars = 7 }) => (
  <span className="wave" aria-hidden="true">{Array.from({ length: bars }, (_, k) => <i key={k} />)}</span>
);

/* ---------- Marquee: speed & direction react to scrolling ---------- */
export function Marquee() {
  const a = ["Every Conversation Holds a Story", "Raw & Real Conversations", "Creators", "Artists", "Entrepreneurs", "Changemakers", "Atithi Kab Aaoge?"];
  const b = ["Har Baat Mein Ek Kahani", "Two Chairs", "One Mic", "A Cup of Chai", "Voices From the Hills", "Long-Form Stories"];
  const r1 = useRef(null), r2 = useRef(null);
  useEffect(() => {
    if (REDUCED) return;
    const tracks = [{ el: r1.current, dir: 1, x: 0 }, { el: r2.current, dir: -1, x: 0 }];
    let raf, lastY = window.scrollY, vel = 0, flip = 1;
    const loop = () => {
      const y = window.scrollY, dy = y - lastY;
      lastY = y;
      vel = lerp(vel, Math.abs(dy), 0.1);
      if (dy > 0) flip = 1; else if (dy < 0) flip = -1;
      tracks.forEach((s) => {
        const third = s.el.scrollWidth / 3;
        s.x -= (0.6 + vel * 0.35) * s.dir * flip;
        if (s.x <= -third) s.x += third;
        if (s.x > 0) s.x -= third;
        s.el.style.transform = `translate3d(${s.x}px,0,0)`;
      });
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);
  const row = (arr) => [...arr, ...arr, ...arr].map((t, k) => <span key={k}>{t}</span>);
  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee"><div className="marquee-track" ref={r1}>{row(a)}</div></div>
      <div className="marquee alt"><div className="marquee-track" ref={r2}>{row(b)}</div></div>
    </div>
  );
}

/* ---------- Quote whose words light up as you scroll ---------- */
export function ScrollQuote({ words, cite }) {
  const ref = useRef(null);
  const [lit, setLit] = useState(0);
  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect(), vh = window.innerHeight;
    const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35));
    setLit(REDUCED ? words.length : Math.round(p * words.length * 1.15));
  });
  return (
    <div className="quote" ref={ref}>
      <Reveal as="span" v="scale" className="mark">“</Reveal>
      <blockquote>
        {words.map((w, k) => {
          const gold = w.startsWith("*");
          return (
            <Fragment key={k}>
              <span className={cx("qw", gold && "gold", k < lit && "lit")}>{w.replace(/^\*/, "")}</span>{" "}
            </Fragment>
          );
        })}
      </blockquote>
      <Reveal as="cite">{cite}</Reveal>
    </div>
  );
}

/* ---------- Golden sound-wave + embers canvas for the hero ---------- */
export function HeroCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || REDUCED) return;
    const ctx = cv.getContext("2d");
    let w, h, raf, visible = true, t = 0;
    let mx = 0.5, my = 0.5, tmx = 0.5, tmy = 0.5;
    const embers = Array.from({ length: 45 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + 0.4,
      s: Math.random() * 0.0012 + 0.0004, o: Math.random() * 0.6 + 0.2, d: Math.random() * Math.PI * 2,
    }));
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.offsetWidth; h = cv.offsetHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const onMove = (e) => { tmx = e.clientX / window.innerWidth; tmy = e.clientY / window.innerHeight; };
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      t += 0.012; mx = lerp(mx, tmx, 0.05); my = lerp(my, tmy, 0.05);
      ctx.clearRect(0, 0, w, h);
      const baseY = h * 0.72;
      for (let l = 0; l < 6; l++) {
        ctx.beginPath();
        const amp = 26 + l * 9 + my * 40, freq = 0.0028 + l * 0.0004;
        for (let x = 0; x <= w; x += 6) {
          const dist = Math.abs(x / w - mx);
          const boost = Math.exp(-dist * dist * 18) * 50;
          const y = baseY + Math.sin(x * freq + t * (1 + l * 0.18) + l) * (amp + boost) * Math.sin(t * 0.5 + l * 0.6);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        const g = ctx.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, "rgba(245,177,26,0)");
        g.addColorStop(0.5, `rgba(245,177,26,${0.32 - l * 0.04})`);
        g.addColorStop(1, "rgba(245,177,26,0)");
        ctx.strokeStyle = g; ctx.lineWidth = l === 0 ? 2 : 1; ctx.stroke();
      }
      embers.forEach((p) => {
        p.y -= p.s; p.d += 0.01;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        const x = p.x * w + Math.sin(p.d) * 12 + (mx - 0.5) * 30 * p.r, y = p.y * h;
        ctx.beginPath(); ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,203,71,${p.o * (0.6 + 0.4 * Math.sin(t * 2 + p.d))})`;
        ctx.shadowBlur = 8; ctx.shadowColor = "rgba(245,177,26,.8)"; ctx.fill(); ctx.shadowBlur = 0;
      });
    };
    draw();
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(cv);
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener("resize", resize); window.removeEventListener("mousemove", onMove);
    };
  }, []);
  return <canvas className="hero-canvas" ref={ref} />;
}

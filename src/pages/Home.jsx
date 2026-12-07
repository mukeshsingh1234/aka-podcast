import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import * as D from "../data.js";
import { CATEGORIES, CHANNEL, EPISODES, POSTS, SHORTS } from "../data.js";
import { useVideo } from "../context.jsx";
import { FINE_POINTER, LOGO, REDUCED, TOTAL_MIN, clamp, initials, pad } from "../lib.js";
import { Brush, Counter, HeroCanvas, Marquee, Reveal, ScrollQuote, Split, Typed, Wave, useScrollFrame } from "../components/anim.jsx";
import {
  Checks, Cta, EpCard, FCards, Faq, PlayIcon, PostCard, Section, SectionHead, ShortCard, SplitMedia, Stats, SubscribeBox, VThumb, YtIcon,
} from "../components/ui.jsx";

const TYPED_WORDS = ["creators", "artists", "entrepreneurs", "changemakers", "musicians", "dreamers"];

function Hero() {
  const open = useVideo();
  const latest = EPISODES[0];
  const layers = useRef([]);

  useEffect(() => {
    if (!FINE_POINTER || REDUCED) return;
    const onMove = (e) => {
      const x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
      layers.current.forEach((l) => {
        if (l) l.style.transform = `translate3d(${-x * l.dataset.depth}px, ${-y * l.dataset.depth}px, 0)`;
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  const layer = (i, depth) => ({ ref: (el) => (layers.current[i] = el), "data-depth": depth, className: "parallax" });

  return (
    <section className="hero">
      <HeroCanvas />
      <div className="hero-bgword" data-speed="0.3" aria-hidden="true">AKA</div>
      <div className="container hero-grid">
        <div>
          <Reveal as="span" className="eyebrow">🎙️ Indian Podcast · New Episodes Regularly</Reveal>
          <Split as="h1" className="h-xl">Every Conversation <br /><Brush shine>Holds a Story</Brush></Split>
          <Reveal as="p" d={3} className="hero-sub"><span>A</span>tithi <span>K</span>ab <span>A</span>aoge Podcast</Reveal>
          <Reveal as="p" d={4} className="lead">
            Unfiltered conversations with <Typed words={TYPED_WORDS} />. The struggles, the wins and everything that usually stays behind the camera.
            Because <strong style={{ color: "var(--cream)" }}>every guest has a story worth hearing.</strong>
          </Reveal>
          <Reveal d={5} className="hero-actions">
            <button className="btn btn--gold magnetic" onClick={() => open({ id: latest.id, title: latest.title })}><PlayIcon /> Watch Latest Episode</button>
            <a href={CHANNEL.subscribe} target="_blank" rel="noopener" className="btn btn--ghost magnetic"><YtIcon /> Subscribe on YouTube</a>
          </Reveal>
          <Reveal d={6} className="hero-meta">
            <div><strong><Counter to={CHANNEL.videos} suffix="+" /></strong><span>Videos</span></div>
            <div><strong><Counter to={CHANNEL.subscribers} suffix="+" /></strong><span>Subscribers</span></div>
            <div><strong><Counter to={EPISODES.length} /></strong><span>Full Episodes</span></div>
          </Reveal>
        </div>
        <Reveal v="scale" d={3} className="hero-visual">
          <div {...layer(0, 14)}>
            <svg className="orbit-text" viewBox="0 0 300 300" aria-hidden="true">
              <defs><path id="orbitPath" d="M150,150 m-132,0 a132,132 0 1,1 264,0 a132,132 0 1,1 -264,0" /></defs>
              <text><textPath href="#orbitPath" textLength="826" lengthAdjust="spacing">HAR BAAT MEIN EK KAHANI ✦ EVERY CONVERSATION HOLDS A STORY ✦ </textPath></text>
            </svg>
            <span className="orbit-ring r1"><span className="dot" /></span>
            <span className="orbit-ring r2" />
          </div>
          <div {...layer(1, 30)}>
            <span className="pulse-ring" /><span className="pulse-ring p2" />
            <img className="logo-big" src={LOGO} alt="AKA Podcast – Atithi Kab Aaoge logo" />
          </div>
          <div {...layer(2, 55)}>
            <div className="hero-badge b1"><span className="live-dot" /><span>New episode <b>Live</b></span></div>
            <div className="hero-badge b2"><Wave bars={5} /><span><b>{Math.round(TOTAL_MIN / 60)}+ hours</b> of stories</span></div>
            <div className="hero-badge b3">☕ <span>Chai-style <b>conversations</b></span></div>
          </div>
        </Reveal>
      </div>
      <div className="scroll-hint"><span className="mouse" />Scroll</div>
    </section>
  );
}

function Latest() {
  const open = useVideo();
  const e = EPISODES[0];
  return (
    <Reveal v="blur" className="latest">
      <div><VThumb id={e.id} title={e.title} duration={e.duration} /></div>
      <div className="latest-info">
        <span className="tag"><span className="live-dot" /> Latest Episode · EP {pad(e.ep)}</span>
        <h3>{e.title}</h3>
        <p>{e.desc}</p>
        <div className="tags">{e.topics.map((t) => <span key={t}>#{t}</span>)}</div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button className="btn btn--gold magnetic" onClick={() => open({ id: e.id, title: e.title })}><PlayIcon /> Watch Now</button>
          <Link to={`/episodes/${e.slug}`} className="btn btn--ghost magnetic">Episode Details</Link>
        </div>
      </div>
    </Reveal>
  );
}

/* Pinned section: vertical scroll moves the episode cards sideways */
function HorizontalEpisodes() {
  const sec = useRef(null), track = useRef(null), bar = useRef(null), dist = useRef(0);
  const list = [...EPISODES.slice(1), EPISODES[0]];

  useEffect(() => {
    const setup = () => {
      if (window.innerWidth <= 960 || REDUCED) {
        sec.current.style.height = ""; track.current.style.transform = ""; dist.current = 0; return;
      }
      dist.current = Math.max(track.current.scrollWidth - window.innerWidth, 0);
      sec.current.style.height = `${window.innerHeight + dist.current}px`;
    };
    setup();
    window.addEventListener("resize", setup);
    return () => window.removeEventListener("resize", setup);
  }, []);

  useScrollFrame(() => {
    if (!dist.current) return;
    const r = sec.current.getBoundingClientRect();
    const p = clamp(-r.top / (sec.current.offsetHeight - window.innerHeight));
    track.current.style.transform = `translate3d(${-p * dist.current}px,0,0)`;
    bar.current.style.transform = `scaleX(${p})`;
  });

  return (
    <section className="hscroll" ref={sec}>
      <div className="hscroll-sticky">
        <div className="hscroll-head">
          <div>
            <Reveal as="span" className="eyebrow">Recent Episodes</Reveal>
            <Split className="h-lg" style={{ marginTop: 14 }}>Stories That <span className="gold">Stay With You</span></Split>
          </div>
          <Reveal><Link to="/episodes" className="link-arrow">View all episodes →</Link></Reveal>
        </div>
        <div className="hscroll-track" ref={track}>
          {list.map((e) => (
            <div className="h-card" style={{ position: "relative" }} key={e.id}>
              <span className="big-num">{pad(e.ep)}</span>
              <EpCard ep={e} />
            </div>
          ))}
        </div>
        <div className="hscroll-progress"><i ref={bar} /></div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Section tight><Latest /></Section>
      <HorizontalEpisodes />

      <Section tight>
        <Stats items={[
          { n: CHANNEL.videos, suffix: "+", label: "Videos Published" },
          { n: EPISODES.length, label: "Full Conversations" },
          { n: TOTAL_MIN, suffix: "+", label: "Minutes of Stories" },
          { n: Object.keys(CATEGORIES).length - 1, label: "Story Categories" },
        ]} />
      </Section>

      <Section>
        <SectionHead center eyebrow="Our Guests" title={<>Who Sits in the <span className="gold">AKA</span> Chair?</>}
          lead="Our chair is reserved for people who carved their own path. Different fields, different journeys, one thing in common: a story worth hearing." />
        <FCards items={D.GUEST_TYPES} numbered cols={4} />
      </Section>

      <Section alt>
        <SectionHead eyebrow="Featured Guests" title={<>Meet the <span className="gold">Storytellers</span></>} side={<Link to="/guests" className="link-arrow">All guests →</Link>} />
        <div className="guest-strip">
          {EPISODES.map((e, i) => (
            <Reveal key={e.id} d={(i % 3) + 1}>
              <Link to={`/episodes/${e.slug}`} className="guest-chip">
                <span className="avatar lg">{initials(e.guest)}</span>
                <span><b>{e.guest}</b><small>{e.role}</small></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Shorts & Highlights" title={<>Short on Time? <span className="gold">A Story in 60 Seconds</span></>}
          lead="The best moments, teasers and trailers from every episode. Watch one and you'll want the full conversation."
          side={<Link to="/shorts" className="link-arrow">All shorts →</Link>} />
        <div className="shorts">{SHORTS.map((s, i) => <Reveal key={s.id} d={(i % 5) + 1}><ShortCard s={s} /></Reveal>)}</div>
      </Section>

      <Section alt>
        <div className="split-layout">
          <SplitMedia alt="AKA Podcast set: two chairs, a mic and two cups of tea" />
          <Reveal v="right">
            <span className="eyebrow">Our Philosophy</span>
            <Split className="h-lg" style={{ margin: "14px 0 22px" }}>Two Chairs, One Mic <br />and <span className="gold">a Cup of Chai</span></Split>
            <p>The idea behind AKA is simple: one guest, one mic and a hot cup of tea. You can see it in our logo, two chairs facing each other with two cups in between. Because real conversations happen when there's no stage, just honesty.</p>
            <p>We look for people whose stories haven't been fully heard yet: local artists, young creators, small-town entrepreneurs and people quietly changing their communities.</p>
            <Checks items={["Long-form, heartfelt conversations", "In Hindi & Hinglish, the language of the heart", "Starting in Uttarakhand, reaching all of India"]} />
            <Link to="/about" className="btn btn--gold magnetic">Read Our Story</Link>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHead center eyebrow="How It Works" title={<>From First Hello to <span className="gold">Final Upload</span></>} />
        <FCards items={D.HOW_IT_WORKS} numbered cols={4} />
      </Section>

      <Section alt>
        <ScrollQuote words={["Every", "person", "is", "a", "walking", "book.", "*All", "*it", "*takes", "*is", "*someone", "*willing", "*to", "*ask."]} cite="— AKA Podcast" />
      </Section>

      <Section>
        <SectionHead center eyebrow="Why Watch AKA?" title={<>Not Just a Podcast, <span className="gold">a Gathering</span></>} />
        <FCards items={D.WHY_WATCH} cols={3} />
      </Section>

      <Section alt>
        <SectionHead eyebrow="From the Blog" title={<>Stories <span className="gold">Beyond the Mic</span></>}
          lead="Behind-the-scenes notes, lessons from our guests and the creative culture we love."
          side={<Link to="/blog" className="link-arrow">Read the blog →</Link>} />
        <div className="ep-grid">{POSTS.slice(0, 3).map((p, i) => <Reveal key={p.slug} d={i + 1}><PostCard post={p} /></Reveal>)}</div>
      </Section>

      <Section><Cta /></Section>

      <Section alt>
        <SectionHead center eyebrow="FAQ" title={<>Your Questions, <span className="gold">Answered</span></>} />
        <Faq items={D.FAQ.slice(0, 5)} />
        <Reveal className="center" style={{ marginTop: 30 }}><Link to="/faq" className="link-arrow">See all questions →</Link></Reveal>
      </Section>

      <Section tight style={{ padding: "80px 0 60px" }}><SubscribeBox /></Section>

    </>
  );
}

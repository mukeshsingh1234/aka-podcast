import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import * as D from "../data.js";
import { CATEGORIES, CHANNEL, EPISODES, SHORTS } from "../data.js";
import { useToast } from "../context.jsx";
import { embedUrl, imgFallback, initials, pad, watchUrl, yt } from "../lib.js";
import { Brush, Reveal } from "../components/anim.jsx";
import {
  Checks, Cta, EpCard, FCards, Glare, PageHero, PlayIcon, SearchIcon, Section, SectionHead, ShortCard, SubscribeBox, YtIcon,
} from "../components/ui.jsx";
import NotFound from "./NotFound.jsx";

/* ---------- All episodes ---------- */
export function Episodes() {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("new");
  const [query, setQuery] = useState(""); // debounced search

  useEffect(() => { const t = setTimeout(() => setQuery(q), 220); return () => clearTimeout(t); }, [q]);

  const list = useMemo(() => {
    const s = query.trim().toLowerCase();
    const r = EPISODES.filter((e) =>
      (cat === "all" || e.category === cat) &&
      (!s || [e.title, e.guest, e.desc, e.role, ...e.topics].join(" ").toLowerCase().includes(s)));
    return sort === "new" ? r : [...r].reverse();
  }, [cat, query, sort]);
  const count = (k) => (k === "all" ? EPISODES.length : EPISODES.filter((e) => e.category === k).length);

  return (
    <>
      <PageHero eyebrow="All Episodes" bg="EPISODES" title={<>Every <Brush>Episode</Brush>, a New Story</>}
        lead="Every full-length conversation in one place. Pick a category, search by guest or topic, and press play. Videos play right here on the website."
        crumbs={[{ label: "Episodes" }]} />
      <Section style={{ paddingTop: 20 }}>
        <Reveal className="toolbar">
          <div className="chips">
            {Object.entries(CATEGORIES).map(([k, v]) => (
              <button key={k} className={`chip ${cat === k ? "active" : ""}`} onClick={() => setCat(k)}>{v} ({count(k)})</button>
            ))}
          </div>
          <div className="toolbar-controls">
            <label className="search"><SearchIcon /><input type="search" placeholder="Search guests or topics…" value={q} onChange={(e) => setQ(e.target.value)} /></label>
            <select className="select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
              <option value="new">Newest first</option><option value="old">Oldest first</option>
            </select>
          </div>
        </Reveal>
        {/* key change remounts the grid so the cards re-animate on every filter */}
        <div className="ep-grid grid-anim" key={`${cat}|${query}|${sort}`}>
          {list.length ? list.map((e, k) => <div key={e.id} style={{ "--k": k }}><EpCard ep={e} /></div>) : (
            <div className="empty"><p style={{ fontSize: "2.5rem" }}>🎙️</p><p>No episodes found for "{query}". Try another search!</p></div>
          )}
        </div>
        <Reveal className="center" style={{ marginTop: 50 }}>
          <p className="lead" style={{ marginBottom: 20 }}>There are {CHANNEL.videos}+ videos on our YouTube channel: full episodes, shorts, trailers and behind-the-scenes clips.</p>
          <a href={`${CHANNEL.url}/videos`} target="_blank" rel="noopener" className="btn btn--ghost magnetic">See All Videos on YouTube →</a>
        </Reveal>
      </Section>
      <Section><Cta /></Section>
      <Section tight style={{ paddingBottom: 60 }}><SubscribeBox /></Section>
    </>
  );
}

/* ---------- Single episode ---------- */
export function Episode() {
  const { slug } = useParams();
  const toast = useToast();
  const [playing, setPlaying] = useState(false);
  const i = EPISODES.findIndex((e) => e.slug === slug);
  const e = EPISODES[i];

  useEffect(() => { if (e) document.title = `${e.guest} – Episode ${e.ep} | AKA Podcast`; }, [e]);
  if (!e) return <NotFound />;

  const prev = EPISODES[i + 1], next = EPISODES[i - 1];
  const more = EPISODES.filter((x) => x.id !== e.id).sort((a, b) => (b.category === e.category) - (a.category === e.category)).slice(0, 3);
  const shorts = SHORTS.filter((s) => s.guest === e.guest);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) { try { await navigator.share({ title: e.title, url }); } catch { /* cancelled */ } }
    else { await navigator.clipboard.writeText(url); toast("Link copied! Share this story with your friends. 🔗"); }
  };

  return (
    <>
      <PageHero eyebrow={`Episode ${pad(e.ep)} · ${CATEGORIES[e.category]}`} bg={`EP ${pad(e.ep)}`} title={e.guest} lead={e.title}
        crumbs={[{ label: "Episodes", to: "/episodes" }, { label: e.guest }]} />
      <Section style={{ paddingTop: 10 }}>
        <Reveal v="scale" className="player-frame">
          {playing ? (
            <iframe src={embedUrl(e.id)} title={e.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          ) : (
            <button className="vthumb" onClick={() => setPlaying(true)} data-cursor="PLAY" aria-label={`Play: ${e.title}`}>
              <img src={yt(e.id, "maxresdefault")} alt={e.title} onError={imgFallback(e.id)} />
              <span className="play"><PlayIcon /></span><span className="duration">{e.duration}</span>
            </button>
          )}
        </Reveal>
        <div className="detail-grid">
          <div>
            <Reveal>
              <span className="eyebrow">About This Episode</span>
              <h2 className="h-md" style={{ margin: "14px 0 20px" }}>{e.title}</h2>
              {e.long.map((p, k) => <p key={k} className="prose-p">{p}</p>)}
            </Reveal>
            <Reveal v="scale" className="learn-box"><h3>What You'll Learn</h3><Checks items={e.learn} /></Reveal>
            <Reveal className="tags">{e.topics.map((t) => <span key={t}>#{t}</span>)}</Reveal>
          </div>
          <aside className="detail-side">
            <Reveal v="right" className="side-card"><span className="avatar xl">{initials(e.guest)}</span><h3>{e.guest}</h3><p>{e.role}</p></Reveal>
            <Reveal v="right" d={2} className="side-card">
              <ul className="meta-list">
                <li><span>Episode</span><b>#{pad(e.ep)}</b></li>
                <li><span>Duration</span><b>{e.duration}</b></li>
                <li><span>Category</span><b>{CATEGORIES[e.category]}</b></li>
                <li><span>Language</span><b>Hindi / Hinglish</b></li>
              </ul>
              <a href={watchUrl(e.id)} target="_blank" rel="noopener" className="btn btn--gold" style={{ width: "100%", justifyContent: "center", marginTop: 18 }}><YtIcon /> Watch on YouTube</a>
              <button className="btn btn--ghost" onClick={share} style={{ width: "100%", justifyContent: "center", marginTop: 10 }}>Share Episode 🔗</button>
            </Reveal>
          </aside>
        </div>
        <div className="ep-nav">
          {prev ? <Reveal v="left"><Link to={`/episodes/${prev.slug}`} className="ep-nav-link" style={{ display: "block" }}><small>← Previous episode</small><b>{prev.guest}</b></Link></Reveal> : <span />}
          {next ? <Reveal v="right"><Link to={`/episodes/${next.slug}`} className="ep-nav-link right" style={{ display: "block" }}><small>Next episode →</small><b>{next.guest}</b></Link></Reveal> : <span />}
        </div>
      </Section>
      {shorts.length > 0 && (
        <Section alt>
          <Reveal as="span" className="eyebrow">Shorts From This Episode</Reveal>
          <div className="shorts" style={{ marginTop: 30 }}>{shorts.map((s) => <Reveal key={s.id}><ShortCard s={s} /></Reveal>)}</div>
        </Section>
      )}
      <Section>
        <SectionHead eyebrow="Keep Watching" title={<>More <span className="gold">Stories</span></>} />
        <div className="ep-grid">{more.map((x, k) => <Reveal key={x.id} d={k + 1}><EpCard ep={x} /></Reveal>)}</div>
      </Section>
      <Section tight style={{ paddingBottom: 60 }}><Cta /></Section>
    </>
  );
}

/* ---------- Guests ---------- */
export function Guests() {
  return (
    <>
      <PageHero eyebrow="Our Guests" bg="GUESTS" title={<>The <Brush>Atithis</Brush> of AKA</>}
        lead="Musicians, artists, creators, mentors and travellers. Every person who has sat in our chair brought a story that stayed with us long after the cameras stopped."
        crumbs={[{ label: "Guests" }]} />
      <Section style={{ paddingTop: 20 }}>
        <div className="guest-grid">
          {EPISODES.map((e, i) => (
            <Reveal key={e.id} d={(i % 3) + 1}>
              <div className="guest-card tilt spot" style={{ height: "100%" }}>
                <Glare />
                <Link to={`/episodes/${e.slug}`} className="guest-cover" data-cursor="VIEW">
                  <div className="img-wrap"><img src={yt(e.id, "maxresdefault")} alt={e.guest} loading="lazy" onError={imgFallback(e.id)} /></div>
                  <span className="avatar xl">{initials(e.guest)}</span>
                </Link>
                <div className="guest-body">
                  <small>{CATEGORIES[e.category]} · Episode {pad(e.ep)}</small>
                  <h3>{e.guest}</h3>
                  <p className="role">{e.role}</p>
                  <p>{e.desc}</p>
                  <div className="tags">{e.topics.slice(0, 3).map((t) => <span key={t}>#{t}</span>)}</div>
                  <Link to={`/episodes/${e.slug}`} className="btn btn--gold btn--sm">Watch Their Story</Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section alt>
        <SectionHead center eyebrow="What They Share" title={<>What Our Guests <span className="gold">Have in Common</span></>}
          lead="Different fields, different cities, different dreams. But the same four qualities show up again and again." />
        <FCards items={D.GUEST_QUALITIES} cols={4} />
      </Section>
      <Section><Cta /></Section>
    </>
  );
}

/* ---------- Shorts ---------- */
export function Shorts() {
  return (
    <>
      <PageHero eyebrow="Shorts & Highlights" bg="SHORTS" title={<>Big Stories in <Brush>Small Moments</Brush></>}
        lead="Teasers, trailers and the most powerful moments from our conversations, all under two minutes." crumbs={[{ label: "Shorts" }]} />
      <Section style={{ paddingTop: 20 }}>
        <div className="shorts">
          {SHORTS.map((s, i) => {
            const ep = EPISODES.find((e) => e.guest === s.guest);
            return (
              <Reveal key={s.id} d={(i % 5) + 1}>
                <ShortCard s={s} />
                {ep && <Link to={`/episodes/${ep.slug}`} className="link-arrow" style={{ fontSize: ".85rem", marginTop: 12 }}>Full episode →</Link>}
              </Reveal>
            );
          })}
        </div>
        <Reveal className="center" style={{ marginTop: 50 }}>
          <a href={`${CHANNEL.url}/shorts`} target="_blank" rel="noopener" className="btn btn--ghost magnetic">More Shorts on YouTube →</a>
        </Reveal>
      </Section>
      <Section alt>
        <SectionHead center eyebrow="Why Shorts?" title={<>Small Clips, <span className="gold">Big Impact</span></>} />
        <FCards items={D.WHY_SHORTS} cols={3} />
      </Section>
      <Section tight style={{ padding: "80px 0 60px" }}><SubscribeBox /></Section>
    </>
  );
}

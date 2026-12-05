import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CATEGORIES, EPISODES, SHORTS, watchUrl } from "../data.js";
import Reveal from "../components/Reveal.jsx";
import { EpisodeCard, ShortCard, initials } from "../components/Cards.jsx";
import { useToast } from "../components/Toast.jsx";
import { YouTubeIcon } from "../components/Icons.jsx";
import { GuestCTA, PageHero } from "../components/Sections.jsx";
import NotFound from "./NotFound.jsx";

export default function EpisodeDetail() {
  const { slug } = useParams();
  const toast = useToast();
  const [playing, setPlaying] = useState(false);
  const idx = EPISODES.findIndex((e) => e.slug === slug);
  const ep = EPISODES[idx];

  useEffect(() => {
    setPlaying(false);
    if (ep) document.title = `${ep.guest} – Episode ${ep.ep} | AKA Podcast`;
  }, [ep]);

  if (!ep) return <NotFound />;

  const prev = EPISODES[idx + 1];
  const next = EPISODES[idx - 1];
  const related = EPISODES.filter((e) => e.id !== ep.id).sort((a, b) => (b.category === ep.category) - (a.category === ep.category)).slice(0, 3);
  const shorts = SHORTS.filter((s) => s.guest === ep.guest);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: ep.title, url }); } catch { /* cancelled */ }
    } else {
      await navigator.clipboard.writeText(url);
      toast("Link copied! Share this story with your friends. 🔗");
    }
  };

  return (
    <>
      <PageHero
        eyebrow={`Episode ${String(ep.ep).padStart(2, "0")} · ${CATEGORIES[ep.category]}`}
        title={ep.guest}
        lead={ep.title}
        crumbs={[{ label: "Episodes", to: "/episodes" }, { label: ep.guest }]}
      />

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="container">
          <Reveal className="player-frame">
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${ep.id}?autoplay=1&rel=0`}
                title={ep.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button className="vthumb" onClick={() => setPlaying(true)} aria-label={`Play: ${ep.title}`}>
                <img src={`https://i.ytimg.com/vi/${ep.id}/maxresdefault.jpg`} alt={ep.title} />
                <span className="play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>
                <span className="duration">{ep.duration}</span>
              </button>
            )}
          </Reveal>

          <div className="detail-grid">
            <div>
              <Reveal>
                <span className="eyebrow">About This Episode</span>
                <h2 className="h-md" style={{ margin: "14px 0 20px" }}>{ep.title}</h2>
                {ep.long.map((p, i) => <p key={i} className="prose-p">{p}</p>)}
              </Reveal>

              <Reveal className="learn-box">
                <h3>What You'll Learn</h3>
                <ul className="checks">
                  {ep.learn.map((l) => <li key={l}>{l}</li>)}
                </ul>
              </Reveal>

              <Reveal>
                <div className="tags">{ep.topics.map((t) => <span key={t}>#{t}</span>)}</div>
              </Reveal>
            </div>

            <aside className="detail-side">
              <Reveal className="side-card">
                <span className="avatar xl">{initials(ep.guest)}</span>
                <h3>{ep.guest}</h3>
                <p>{ep.role}</p>
              </Reveal>
              <Reveal className="side-card">
                <ul className="meta-list">
                  <li><span>Episode</span><b>#{String(ep.ep).padStart(2, "0")}</b></li>
                  <li><span>Duration</span><b>{ep.duration}</b></li>
                  <li><span>Category</span><b>{CATEGORIES[ep.category]}</b></li>
                  <li><span>Language</span><b>Hindi / Hinglish</b></li>
                </ul>
                <a href={watchUrl(ep.id)} target="_blank" rel="noopener" className="btn btn--gold" style={{ width: "100%", justifyContent: "center", marginTop: 18 }}>
                  <YouTubeIcon /> Watch on YouTube
                </a>
                <button className="btn btn--ghost" onClick={share} style={{ width: "100%", justifyContent: "center", marginTop: 10 }}>Share Episode 🔗</button>
              </Reveal>
            </aside>
          </div>

          <div className="ep-nav">
            {prev ? (
              <Link to={`/episodes/${prev.slug}`} className="ep-nav-link"><small>← Previous episode</small><b>{prev.guest}</b></Link>
            ) : <span />}
            {next ? (
              <Link to={`/episodes/${next.slug}`} className="ep-nav-link right"><small>Next episode →</small><b>{next.guest}</b></Link>
            ) : <span />}
          </div>
        </div>
      </section>

      {shorts.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <Reveal><span className="eyebrow">Shorts From This Episode</span></Reveal>
            <div className="shorts" style={{ marginTop: 30 }}>
              {shorts.map((s) => <Reveal key={s.id}><ShortCard s={s} /></Reveal>)}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <Reveal className="section-head"><div><span className="eyebrow">Keep Watching</span><h2 className="h-lg" style={{ marginTop: 14 }}>More <span className="gold">Stories</span></h2></div></Reveal>
          <div className="ep-grid">
            {related.map((e, i) => <Reveal key={e.id} delay={i + 1}><EpisodeCard ep={e} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ paddingBottom: 60 }}><div className="container"><GuestCTA /></div></section>
    </>
  );
}

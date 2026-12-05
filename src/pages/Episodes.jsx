import { useMemo, useState } from "react";
import { CATEGORIES, CHANNEL, EPISODES } from "../data.js";
import Reveal from "../components/Reveal.jsx";
import { EpisodeCard } from "../components/Cards.jsx";
import { SearchIcon } from "../components/Icons.jsx";
import { GuestCTA, PageHero, SubscribeBox } from "../components/Sections.jsx";

export default function Episodes() {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("new");

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const out = EPISODES.filter((e) => {
      if (cat !== "all" && e.category !== cat) return false;
      if (!term) return true;
      return [e.title, e.guest, e.desc, e.role, ...e.topics].join(" ").toLowerCase().includes(term);
    });
    return sort === "new" ? out : [...out].reverse();
  }, [cat, q, sort]);

  const count = (c) => (c === "all" ? EPISODES.length : EPISODES.filter((e) => e.category === c).length);

  return (
    <>
      <PageHero
        eyebrow="All Episodes"
        title={<>Every <span className="brush">Episode</span>, a New Story</>}
        lead="Every full-length conversation in one place. Pick a category, search by guest or topic, and press play. Videos play right here on the website."
        crumbs={[{ label: "Episodes" }]}
      />

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="toolbar">
            <div className="chips">
              {Object.entries(CATEGORIES).map(([key, label]) => (
                <button key={key} className={`chip ${cat === key ? "active" : ""}`} onClick={() => setCat(key)}>
                  {label} ({count(key)})
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <label className="search">
                <SearchIcon />
                <input type="search" placeholder="Search guests or topics…" value={q} onChange={(e) => setQ(e.target.value)} />
              </label>
              <div className="field" style={{ margin: 0 }}>
                <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" style={{ borderRadius: 100, padding: "13px 20px" }}>
                  <option value="new">Newest first</option>
                  <option value="old">Oldest first</option>
                </select>
              </div>
            </div>
          </div>

          <div className="ep-grid">
            {list.length ? (
              list.map((ep) => <Reveal key={ep.id}><EpisodeCard ep={ep} /></Reveal>)
            ) : (
              <div className="empty">
                <p style={{ fontSize: "2.5rem" }}>🎙️</p>
                <p>No episodes found for "{q}". Try another search!</p>
              </div>
            )}
          </div>

          <Reveal className="center" style={{ marginTop: 50 }}>
            <p className="lead" style={{ marginBottom: 20 }}>
              There are {CHANNEL.videos}+ videos on our YouTube channel: full episodes, shorts, trailers and behind-the-scenes clips.
            </p>
            <a href={`${CHANNEL.url}/videos`} target="_blank" rel="noopener" className="btn btn--ghost">See All Videos on YouTube →</a>
          </Reveal>
        </div>
      </section>

      <section className="section"><div className="container"><GuestCTA /></div></section>
      <section className="section--tight" style={{ paddingBottom: 60 }}><div className="container"><SubscribeBox /></div></section>
    </>
  );
}

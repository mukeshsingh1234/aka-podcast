import { Link } from "react-router-dom";
import { CATEGORIES, EPISODES, thumb } from "../data.js";
import Reveal from "../components/Reveal.jsx";
import { initials } from "../components/Cards.jsx";
import { GuestCTA, PageHero, SectionHead, Feature } from "../components/Sections.jsx";

const QUALITIES = [
  { icon: "🔥", title: "Grit", text: "Every guest has kept going through years when nobody was watching." },
  { icon: "🎯", title: "Purpose", text: "They know why they do what they do, and it shows in every answer." },
  { icon: "🌱", title: "Growth", text: "They started small and kept learning, adapting and building." },
  { icon: "💛", title: "Heart", text: "Behind the skills and success, they are warm and genuine people." },
];

export default function Guests() {
  return (
    <>
      <PageHero
        eyebrow="Our Guests"
        title={<>The <span className="brush">Atithis</span> of AKA</>}
        lead="Musicians, artists, creators, mentors and travellers. Every person who has sat in our chair brought a story that stayed with us long after the cameras stopped."
        crumbs={[{ label: "Guests" }]}
      />

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="guest-grid">
            {EPISODES.map((e, i) => (
              <Reveal key={e.id} delay={(i % 3) + 1} className="guest-card">
                <div className="guest-cover">
                  <img src={thumb(e.id, "maxresdefault")} alt={e.guest} loading="lazy" onError={(ev) => (ev.currentTarget.src = thumb(e.id))} />
                  <span className="avatar xl">{initials(e.guest)}</span>
                </div>
                <div className="guest-body">
                  <small>{CATEGORIES[e.category]} · Episode {String(e.ep).padStart(2, "0")}</small>
                  <h3>{e.guest}</h3>
                  <p className="role">{e.role}</p>
                  <p>{e.desc}</p>
                  <div className="tags">{e.topics.slice(0, 3).map((t) => <span key={t}>#{t}</span>)}</div>
                  <Link to={`/episodes/${e.slug}`} className="btn btn--gold btn--sm">Watch Their Story</Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead center eyebrow="What They Share" title={<>What Our Guests <span className="gold">Have in Common</span></>} lead="Different fields, different cities, different dreams. But the same four qualities show up again and again." />
          <div className="cards-4">
            {QUALITIES.map((q, i) => <Reveal key={q.title} delay={i + 1} className="f-card"><Feature {...q} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section"><div className="container"><GuestCTA /></div></section>
    </>
  );
}

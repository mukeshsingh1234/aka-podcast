import { Link } from "react-router-dom";
import { CHANNEL, EPISODES, SHORTS } from "../data.js";
import Reveal from "../components/Reveal.jsx";
import { ShortCard } from "../components/Cards.jsx";
import { PageHero, SectionHead, SubscribeBox, Feature } from "../components/Sections.jsx";

const WHY = [
  { icon: "⚡", title: "Quick Inspiration", text: "One powerful moment from a long conversation, perfect for a short break." },
  { icon: "🎬", title: "Trailers & Teasers", text: "Get a first look at upcoming episodes before they go live." },
  { icon: "📲", title: "Made to Share", text: "Found a clip that hit home? Send it to a friend who needs to hear it." },
];

export default function Shorts() {
  return (
    <>
      <PageHero
        eyebrow="Shorts & Highlights"
        title={<>Big Stories in <span className="brush">Small Moments</span></>}
        lead="Teasers, trailers and the most powerful moments from our conversations, all under two minutes."
        crumbs={[{ label: "Shorts" }]}
      />

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="shorts">
            {SHORTS.map((s, i) => {
              const ep = EPISODES.find((e) => e.guest === s.guest);
              return (
                <Reveal key={s.id} delay={(i % 4) + 1}>
                  <ShortCard s={s} />
                  {ep && <Link to={`/episodes/${ep.slug}`} className="link-arrow" style={{ fontSize: ".85rem", marginTop: 12 }}>Full episode →</Link>}
                </Reveal>
              );
            })}
          </div>
          <Reveal className="center" style={{ marginTop: 50 }}>
            <a href={`${CHANNEL.url}/shorts`} target="_blank" rel="noopener" className="btn btn--ghost">More Shorts on YouTube →</a>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead center eyebrow="Why Shorts?" title={<>Small Clips, <span className="gold">Big Impact</span></>} />
          <div className="cards-3">
            {WHY.map((w, i) => <Reveal key={w.title} delay={i + 1} className="f-card"><Feature {...w} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ padding: "80px 0 60px" }}><div className="container"><SubscribeBox /></div></section>
    </>
  );
}

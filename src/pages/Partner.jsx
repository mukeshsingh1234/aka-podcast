import { Link } from "react-router-dom";
import { CHANNEL, EPISODES } from "../data.js";
import { LOGO } from "../data.js";
import Reveal, { Counter } from "../components/Reveal.jsx";
import { Feature, PageHero, SectionHead } from "../components/Sections.jsx";

const OPTIONS = [
  { icon: "🎯", title: "Episode Sponsorship", text: "Present a full episode with a natural host mention at the start and a call-to-action at the end." },
  { icon: "📦", title: "Product Integration", text: "Your product appears naturally on set or in the conversation, in an authentic way that fits." },
  { icon: "✂️", title: "Branded Shorts", text: "Short-form clips created around your brand message, built for Instagram and YouTube Shorts." },
  { icon: "☕", title: "Venue Partnerships", text: "Cafés, studios and co-working spaces can host recordings and get featured on the show." },
  { icon: "🎤", title: "Live Podcast Events", text: "Bring a live AKA session to your college fest, meetup or community event." },
  { icon: "🤝", title: "Creator Collabs", text: "Fellow creators and channels: let's build crossover content that serves both audiences." },
];

const WHY = [
  "A loyal, growing Hindi/Hinglish-speaking audience",
  "Long-form content with high attention and trust",
  "Strong local reach in Dehradun and Uttarakhand",
  "Authentic, story-led integrations, never pushy ads",
  "Every partnership tailored to your goals and budget",
];

export default function Partner() {
  return (
    <>
      <PageHero
        eyebrow="Partner With Us"
        title={<>Let's Build <span className="brush">Something</span> Together</>}
        lead="Reach an engaged audience through authentic stories. We partner with brands, businesses and creators who share our love for real conversations."
        crumbs={[{ label: "Partner With Us" }]}
      />

      <section className="section--tight">
        <div className="container">
          <Reveal className="stats">
            <div className="stat"><strong><Counter to={CHANNEL.videos} suffix="+" /></strong><span>Videos</span></div>
            <div className="stat"><strong><Counter to={CHANNEL.subscribers} suffix="+" /></strong><span>Subscribers</span></div>
            <div className="stat"><strong><Counter to={EPISODES.length} /></strong><span>Long-Form Episodes</span></div>
            <div className="stat"><strong>1hr+</strong><span>Average Episode</span></div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead center eyebrow="Ways to Partner" title={<>Partnership <span className="gold">Options</span></>} lead="Flexible formats for businesses of every size, from local cafés to national brands." />
          <div className="cards-3">
            {OPTIONS.map((o, i) => <Reveal key={o.title} delay={(i % 3) + 1} className="f-card"><Feature {...o} num={`0${i + 1}`} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <Reveal className="split-media">
            <img src={LOGO} alt="AKA Podcast" />
            <span className="frame" />
          </Reveal>
          <Reveal delay={1}>
            <span className="eyebrow">Why AKA?</span>
            <h2 className="h-lg" style={{ margin: "14px 0 22px" }}>Attention That <span className="gold">Actually Lasts</span></h2>
            <p>People don't skim a one-hour conversation. They sit with it. That's why story-led partnerships on long-form podcasts build real trust, far beyond what a quick ad can do.</p>
            <ul className="checks">{WHY.map((w) => <li key={w}>{w}</li>)}</ul>
            <Link to="/contact" className="btn btn--gold">Request a Media Kit</Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="cta">
            <span className="eyebrow">Let's Talk</span>
            <h2 className="h-lg">Ready to <span className="brush">Partner</span>?</h2>
            <p>Tell us about your brand and goals. We'll get back to you with ideas and options that fit.</p>
            <div className="btns">
              <Link to="/contact" className="btn btn--gold">Contact Us</Link>
              <Link to="/episodes" className="btn btn--ghost">Watch Our Episodes</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

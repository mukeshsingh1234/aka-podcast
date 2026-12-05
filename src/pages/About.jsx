import { Link } from "react-router-dom";
import { CHANNEL, EPISODES } from "../data.js";
import { LOGO } from "../data.js";
import Reveal, { Counter } from "../components/Reveal.jsx";
import { Feature, GuestCTA, PageHero, SectionHead, SubscribeBox } from "../components/Sections.jsx";

const LOGO_PARTS = [
  { icon: "🎙️", title: "The Vintage Mic", text: "An old-school microphone, because storytelling is an ancient tradition. We're simply bringing it into a new era." },
  { icon: "🪑", title: "Two Chairs", text: "Host and guest as equals. Not an interview, a conversation. Face to face, heart to heart." },
  { icon: "☕", title: "Two Cups of Chai", text: "Every great conversation in India happens over tea. That warmth runs through every episode." },
  { icon: "✨", title: "The Golden K", text: "The golden \"K\" in the middle stands for \"Kab\" (when): the question we always ask, when is the next guest coming?" },
];

const VALUES = [
  { icon: "🫶", title: "Atithi Devo Bhava", text: "A guest is like family. Presenting their story with respect and honesty is our first rule." },
  { icon: "🔍", title: "Honesty", text: "No fake drama, no misleading clickbait. The struggle and the success are both raw and real." },
  { icon: "🌱", title: "Local to Global", text: "Giving talent from the hills and small towns the stage it truly deserves." },
  { icon: "📚", title: "Learning & Inspiration", text: "Every viewer should leave each episode having learned something and feeling a little more inspired." },
  { icon: "🤝", title: "Community", text: "Your comments, suggestions and recommendations are what keep AKA moving forward." },
  { icon: "🎬", title: "Quality", text: "Clear audio, clean video and thoughtful editing, so your experience always feels premium." },
];

const JOURNEY = [
  { when: "The Beginning", title: "An idea born from a question", text: "\"Everyone has a story, but who is listening?\" That question laid the foundation of AKA: two chairs, one mic and one camera." },
  { when: "The Trailer", title: "Melody, Struggle & Success", text: "Our first trailer went live and people immediately asked: when is the full episode? That's when \"Atithi Kab Aaoge\" found its real meaning." },
  { when: "Episode 01", title: "Inside Uttarakhand's music industry", text: "Our first full conversation with Naveen Dhyani opened up the world of Pahadi music like never before." },
  { when: "Episodes 02–04", title: "Artists and changemakers", text: "Shivam Dimri's 15+ instruments, Brijesh Chandra's free army training and Prateek Choudhary's tattoo journey." },
  { when: "Episodes 05–06", title: "Creators and culture", text: "Yatharth Singh's path from dance to business, and a German guest's first Pahadi wedding." },
  { when: "What's Next", title: "When will the next guest come?", text: "New guests, new cities, new stories. And maybe the next chair is yours." },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>Our <span className="brush">Story</span></>}
        lead="A podcast that asks questions, listens closely and gives every guest's story the space it deserves."
        crumbs={[{ label: "About" }]}
      />

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container split">
          <Reveal className="split-media">
            <img src={LOGO} alt="AKA Podcast logo" />
            <span className="frame" />
          </Reveal>
          <Reveal delay={1}>
            <span className="eyebrow">What Is AKA?</span>
            <h2 className="h-lg" style={{ margin: "14px 0 22px" }}><span className="gold">A</span>tithi <span className="gold">K</span>ab <span className="gold">A</span>aoge</h2>
            <p>
              AKA Podcast is a long-form conversation show where we invite creators, entrepreneurs, artists and changemakers
              to take a seat in our chair. We believe that <strong style={{ color: "var(--cream)" }}>every guest has a story worth hearing.</strong>
            </p>
            <p>
              Our name says it all. In India, waiting for a guest feels like a celebration: "Atithi kab aaoge?" ("When will
              you come, dear guest?"). We welcome every guest the same way, with tea, an open heart and no rush.
            </p>
            <p>
              Our tagline is <strong style={{ color: "var(--gold)" }}>"Every Conversation Holds a Story"</strong> (Har Baat Mein Ek Kahani),
              because even the smallest moment has a whole journey behind it. It just needs someone to ask and listen.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <Reveal className="stats">
            <div className="stat"><strong><Counter to={CHANNEL.videos} suffix="+" /></strong><span>Videos</span></div>
            <div className="stat"><strong><Counter to={CHANNEL.subscribers} suffix="+" /></strong><span>Subscribers</span></div>
            <div className="stat"><strong><Counter to={EPISODES.length} /></strong><span>Featured Guests</span></div>
            <div className="stat"><strong>∞</strong><span>Stories to Tell</span></div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Mission</span>
            <h2 className="h-lg" style={{ margin: "14px 0 22px" }}>Give Every Story <span className="gold">a Stage</span></h2>
            <p>Our mission is to discover and amplify inspiring people whose journeys rarely make the headlines, and to share their stories in a way that is honest, warm and genuinely useful to our viewers.</p>
          </Reveal>
          <Reveal delay={1}>
            <span className="eyebrow">Vision</span>
            <h2 className="h-lg" style={{ margin: "14px 0 22px" }}>A Library of <span className="gold">Real Lives</span></h2>
            <p>We want AKA to become a library of real Indian stories, a place where anyone looking for inspiration, guidance or simply a good conversation can find someone who has walked the path before them.</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <Reveal className="host-card">
            <span className="avatar">AY</span>
            <div>
              <span className="eyebrow">Meet the Host</span>
              <h3>Avinash Yadav</h3>
              <p className="role">Host &amp; Founder, AKA Podcast</p>
              <p>
                Avinash is the voice in the other chair. Curious, warm and always ready with a follow-up question, he started
                AKA to give real people the time and attention their stories deserve.
              </p>
              <p>
                His style is simple: listen more than you talk, never rush a story, and treat every guest like family.
                That's the spirit of "Atithi Devo Bhava" that runs through every episode.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead center eyebrow="The Meaning of Our Logo" title={<>The Story <span className="gold">Hidden in Our Logo</span></>} lead="Black, gold and cream. Every colour and every element was chosen with intention." />
          <div className="cards-4">
            {LOGO_PARTS.map((p, i) => <Reveal key={p.title} delay={i + 1} className="f-card"><Feature {...p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead center eyebrow="Our Values" title={<>What We <span className="gold">Stand For</span></>} />
          <div className="cards-3">
            {VALUES.map((v, i) => <Reveal key={v.title} delay={(i % 3) + 1} className="f-card"><Feature {...v} num={`0${i + 1}`} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead center eyebrow="Our Journey So Far" title={<>The AKA <span className="gold">Timeline</span></>} />
          <div className="timeline">
            {JOURNEY.map((j) => (
              <Reveal key={j.title} className="t-item">
                <small>{j.when}</small>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="center" style={{ marginTop: 10 }}>
            <Link to="/episodes" className="btn btn--gold">Watch All Episodes</Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="quote">
            <span className="mark">“</span>
            <blockquote>Stories make the world <span>smaller</span> and our hearts <span>bigger</span>.</blockquote>
            <cite>— Team AKA</cite>
          </Reveal>
        </div>
      </section>

      <section className="section--tight"><div className="container"><GuestCTA /></div></section>
      <section className="section--tight" style={{ padding: "80px 0 60px" }}><div className="container"><SubscribeBox /></div></section>
    </>
  );
}

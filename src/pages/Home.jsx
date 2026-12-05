import { Link } from "react-router-dom";
import { CHANNEL, EPISODES, SHORTS, CATEGORIES, POSTS, FAQS, durationToMinutes } from "../data.js";
import { LOGO } from "../data.js";
import Reveal, { Counter } from "../components/Reveal.jsx";
import { EpisodeCard, PostCard, ShortCard, VideoThumb, initials } from "../components/Cards.jsx";
import { YouTubeIcon, PlayIcon, Wave } from "../components/Icons.jsx";
import { usePlayer } from "../components/Player.jsx";
import { FAQ, Feature, GuestCTA, Marquee, SectionHead, SubscribeBox } from "../components/Sections.jsx";

const PILLARS = [
  { icon: "🎨", title: "Artists & Musicians", text: "The hard work behind the melody, the colour and the rhythm. Artists who are building an identity through their craft." },
  { icon: "📱", title: "Creators & Influencers", text: "The real life behind the camera: consistency, trolls, brand deals and the truth about growth." },
  { icon: "🚀", title: "Entrepreneurs", text: "People who started from zero and built something real. Stories of risk, loss, comebacks and success." },
  { icon: "🇮🇳", title: "Changemakers", text: "People quietly changing society without any noise. Stories of service, struggle and true inspiration." },
];

const WHY = [
  { icon: "🎙️", title: "Raw & Real", text: "No script, no filter. Just honest conversation, like two friends talking over a cup of tea." },
  { icon: "☕", title: "Chai-Style Conversations", text: "We treat every guest like family. That's why they open up and share the stories they rarely tell." },
  { icon: "🏔️", title: "Voices From the Hills", text: "A stage for talent from Uttarakhand and beyond, people who deserve far more attention than they get." },
  { icon: "💡", title: "Lessons in Every Episode", text: "Practical takeaways on careers, money, mindset and life from people who have lived it." },
  { icon: "🎧", title: "Long-Form + Shorts", text: "Hour-long deep dives or 60-second highlights. Watch whatever fits your day." },
  { icon: "🤝", title: "Community First", text: "Your suggestions help choose our next guest. This podcast belongs to you as much as it does to us." },
];

const STEPS = [
  { icon: "🔍", title: "We find the story", text: "Through your recommendations and our own search, we find people with journeys worth sharing." },
  { icon: "☕", title: "We pour the chai", text: "A relaxed pre-chat, no script. We get to know the person behind the profile." },
  { icon: "🎙️", title: "We hit record", text: "Two chairs, two mics, one honest conversation that goes wherever it needs to go." },
  { icon: "🚀", title: "You hear it first", text: "Full episode, shorts and highlights go live on YouTube for you to watch and share." },
];

export default function Home() {
  const play = usePlayer();
  const [latest, ...rest] = EPISODES;
  const totalMinutes = EPISODES.reduce((s, e) => s + durationToMinutes(e.duration), 0);

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <Reveal as="span" className="eyebrow">🎙️ Indian Podcast · New Episodes Regularly</Reveal>
            <Reveal as="h1" delay={1} className="h-xl">
              Every Conversation <br /><span className="brush">Holds a Story</span>
            </Reveal>
            <Reveal as="p" delay={2} className="hero-sub">
              <span>A</span>tithi <span>K</span>ab <span>A</span>aoge Podcast
            </Reveal>
            <Reveal as="p" delay={2} className="lead">
              Unfiltered conversations with creators, entrepreneurs, artists and changemakers. The struggles,
              the wins and everything that usually stays behind the camera.
              Because <strong style={{ color: "var(--cream)" }}>every guest has a story worth hearing.</strong>
            </Reveal>
            <Reveal delay={3} className="hero-actions">
              <button className="btn btn--gold" onClick={() => play({ id: latest.id, title: latest.title })}>
                <PlayIcon /> Watch Latest Episode
              </button>
              <a href={CHANNEL.subscribe} target="_blank" rel="noopener" className="btn btn--ghost">
                <YouTubeIcon /> Subscribe on YouTube
              </a>
            </Reveal>
            <Reveal delay={4} className="hero-meta">
              <div><strong><Counter to={CHANNEL.videos} suffix="+" /></strong><span>Videos</span></div>
              <div><strong><Counter to={CHANNEL.subscribers} suffix="+" /></strong><span>Subscribers</span></div>
              <div><strong><Counter to={EPISODES.length} /></strong><span>Full Episodes</span></div>
            </Reveal>
          </div>

          <Reveal delay={2} className="hero-visual">
            <span className="ring" />
            <span className="ring" />
            <img className="logo-big" src={LOGO} alt="AKA Podcast – Atithi Kab Aaoge logo" />
            <div className="hero-badge b1"><span className="live-dot" /> <span>New episode <b>Live</b></span></div>
            <div className="hero-badge b2"><Wave bars={5} /> <span><b>{Math.round(totalMinutes / 60)}+ hours</b> of stories</span></div>
          </Reveal>
        </div>
      </section>

      <Marquee />

      {/* ---------- LATEST EPISODE ---------- */}
      <section className="section section--tight">
        <div className="container">
          <Reveal className="latest">
            <VideoThumb id={latest.id} title={latest.title} duration={latest.duration} />
            <div className="latest-info">
              <span className="tag"><span className="live-dot" /> Latest Episode · EP {String(latest.ep).padStart(2, "0")}</span>
              <h3>{latest.title}</h3>
              <p>{latest.desc}</p>
              <div className="tags">{latest.topics.map((t) => <span key={t}>#{t}</span>)}</div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button className="btn btn--gold" onClick={() => play({ id: latest.id, title: latest.title })}>
                  <PlayIcon /> Watch Now
                </button>
                <Link to={`/episodes/${latest.slug}`} className="btn btn--ghost">Episode Details</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- EPISODES ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Recent Episodes"
            title={<>Stories That <span className="gold">Stay With You</span></>}
            lead="Inside the music industry, a tattoo artist's eight-year journey, or a mentor who trains kids for the army for free. Every episode opens up a new world."
          >
            <Link to="/episodes" className="link-arrow">View all episodes →</Link>
          </SectionHead>
          <div className="ep-grid">
            {rest.slice(0, 3).map((ep, i) => (
              <Reveal key={ep.id} delay={i + 1}><EpisodeCard ep={ep} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- STATS ---------- */}
      <section className="section--tight">
        <div className="container">
          <Reveal className="stats">
            <div className="stat"><strong><Counter to={CHANNEL.videos} suffix="+" /></strong><span>Videos Published</span></div>
            <div className="stat"><strong><Counter to={EPISODES.length} /></strong><span>Full Conversations</span></div>
            <div className="stat"><strong><Counter to={totalMinutes} suffix="+" /></strong><span>Minutes of Stories</span></div>
            <div className="stat"><strong><Counter to={Object.keys(CATEGORIES).length - 1} /></strong><span>Story Categories</span></div>
          </Reveal>
        </div>
      </section>

      {/* ---------- PILLARS ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            center
            eyebrow="Our Guests"
            title={<>Who Sits in the <span className="gold">AKA</span> Chair?</>}
            lead="Our chair is reserved for people who carved their own path. Different fields, different journeys, one thing in common: a story worth hearing."
          />
          <div className="cards-4">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i + 1} className="f-card"><Feature {...p} num={`0${i + 1}`} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- GUEST STRIP ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Featured Guests" title={<>Meet the <span className="gold">Storytellers</span></>}>
            <Link to="/guests" className="link-arrow">All guests →</Link>
          </SectionHead>
          <div className="guest-strip">
            {EPISODES.map((e, i) => (
              <Reveal key={e.id} delay={(i % 4) + 1}>
                <Link to={`/episodes/${e.slug}`} className="guest-chip">
                  <span className="avatar lg">{initials(e.guest)}</span>
                  <span><b>{e.guest}</b><small>{e.role}</small></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SHORTS ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Shorts & Highlights"
            title={<>Short on Time? <span className="gold">A Story in 60 Seconds</span></>}
            lead="The best moments, teasers and trailers from every episode. Watch one and you'll want the full conversation."
          >
            <Link to="/shorts" className="link-arrow">All shorts →</Link>
          </SectionHead>
          <div className="shorts">
            {SHORTS.map((s, i) => (
              <Reveal key={s.id} delay={(i % 4) + 1}><ShortCard s={s} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- ABOUT TEASER ---------- */}
      <section className="section section--alt">
        <div className="container split">
          <Reveal className="split-media">
            <img src={LOGO} alt="AKA Podcast set: two chairs, a mic and two cups of tea" />
            <span className="frame" />
          </Reveal>
          <Reveal delay={1}>
            <span className="eyebrow">Our Philosophy</span>
            <h2 className="h-lg" style={{ margin: "14px 0 22px" }}>Two Chairs, One Mic <br />and <span className="gold">a Cup of Chai</span></h2>
            <p>
              The idea behind AKA is simple: one guest, one mic and a hot cup of tea. You can see it in our logo, two chairs
              facing each other with two cups in between. Because real conversations happen when there's no stage, just honesty.
            </p>
            <p>
              We look for people whose stories haven't been fully heard yet: local artists, young creators, small-town
              entrepreneurs and people quietly changing their communities.
            </p>
            <ul className="checks">
              <li>Long-form, heartfelt conversations</li>
              <li>In Hindi &amp; Hinglish, the language of the heart</li>
              <li>Starting in Uttarakhand, reaching all of India</li>
            </ul>
            <Link to="/about" className="btn btn--gold">Read Our Story</Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead center eyebrow="How It Works" title={<>From First Hello to <span className="gold">Final Upload</span></>} />
          <div className="cards-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i + 1} className="f-card"><Feature {...s} num={`0${i + 1}`} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- QUOTE ---------- */}
      <section className="section section--alt">
        <div className="container">
          <Reveal className="quote">
            <span className="mark">“</span>
            <blockquote>Every person is a walking book. <span>All it takes is someone willing to ask.</span></blockquote>
            <cite>— AKA Podcast</cite>
          </Reveal>
        </div>
      </section>

      {/* ---------- WHY AKA ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead center eyebrow="Why Watch AKA?" title={<>Not Just a Podcast, <span className="gold">a Gathering</span></>} />
          <div className="cards-3">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={(i % 3) + 1} className="f-card"><Feature {...w} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- BLOG ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="From the Blog" title={<>Stories <span className="gold">Beyond the Mic</span></>} lead="Behind-the-scenes notes, lessons from our guests and the creative culture we love.">
            <Link to="/blog" className="link-arrow">Read the blog →</Link>
          </SectionHead>
          <div className="ep-grid">
            {POSTS.slice(0, 3).map((p, i) => <Reveal key={p.slug} delay={i + 1}><PostCard post={p} /></Reveal>)}
          </div>
        </div>
      </section>

      {/* ---------- GUEST CTA ---------- */}
      <section className="section"><div className="container"><GuestCTA /></div></section>

      {/* ---------- FAQ ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead center eyebrow="FAQ" title={<>Your Questions, <span className="gold">Answered</span></>} />
          <FAQ items={FAQS.slice(0, 5)} />
          <Reveal className="center" style={{ marginTop: 30 }}><Link to="/faq" className="link-arrow">See all questions →</Link></Reveal>
        </div>
      </section>

      <section className="section--tight" style={{ padding: "80px 0 60px" }}>
        <div className="container"><SubscribeBox /></div>
      </section>
    </>
  );
}

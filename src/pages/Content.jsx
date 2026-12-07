import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import * as D from "../data.js";
import { CHANNEL, CONTACT, EPISODES, POSTS } from "../data.js";
import { useToast } from "../context.jsx";
import { clamp, imgFallback, yt } from "../lib.js";
import { Brush, Reveal, ScrollQuote, useScrollFrame } from "../components/anim.jsx";
import {
  Checks, Cta, FCards, Faq, PageHero, PostCard, Section, SectionHead, Socials, SplitMedia, Stats, SubscribeBox,
} from "../components/ui.jsx";
import NotFound from "./NotFound.jsx";
import Team from "../components/Team.jsx";

/* ---------- Blog ---------- */
export function Blog() {
  const cats = ["All", ...new Set(POSTS.map((p) => p.category))];
  const [cat, setCat] = useState("All");
  const [feat, ...rest] = POSTS;
  const list = cat === "All" ? rest : POSTS.filter((p) => p.category === cat);
  return (
    <>
      <PageHero eyebrow="Blog & Stories" bg="BLOG" title={<>Stories <Brush>Beyond</Brush> the Mic</>}
        lead="Behind-the-scenes notes, lessons from our guests and reflections on the creative culture we love." crumbs={[{ label: "Blog" }]} />
      <Section style={{ paddingTop: 20 }}>
        {cat === "All" && (
          <Reveal v="blur" className="featured-post">
            <Link to={`/blog/${feat.slug}`} className="post-cover" data-cursor="READ">
              <img src={yt(feat.cover, "maxresdefault")} alt="" onError={imgFallback(feat.cover)} /><span className="tag">Featured</span>
            </Link>
            <div>
              <small style={{ color: "var(--gold)", letterSpacing: ".15em", textTransform: "uppercase", fontWeight: 600, fontSize: ".78rem" }}>{feat.category} · {feat.read}</small>
              <h2 className="h-md" style={{ margin: "14px 0 16px" }}><Link to={`/blog/${feat.slug}`}>{feat.title}</Link></h2>
              <p style={{ color: "var(--muted)", marginBottom: 24 }}>{feat.excerpt}</p>
              <Link to={`/blog/${feat.slug}`} className="btn btn--gold magnetic">Read the Story</Link>
            </div>
          </Reveal>
        )}
        <Reveal className="chips" style={{ margin: "50px 0 34px" }}>
          {cats.map((c) => <button key={c} className={`chip ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>)}
        </Reveal>
        <div className="ep-grid grid-anim" key={cat}>
          {list.map((p, k) => <div key={p.slug} style={{ "--k": k }}><PostCard post={p} /></div>)}
        </div>
      </Section>
      <Section tight style={{ paddingBottom: 60 }}><SubscribeBox /></Section>
    </>
  );
}

export function Post() {
  const { slug } = useParams();
  const p = POSTS.find((x) => x.slug === slug);
  useEffect(() => { if (p) document.title = `${p.title} | AKA Podcast`; }, [p]);
  if (!p) return <NotFound />;
  const more = POSTS.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={`${p.category} · ${p.read}`} title={p.title} lead={p.excerpt} crumbs={[{ label: "Blog", to: "/blog" }, { label: p.category }]} />
      <Section style={{ paddingTop: 10 }}>
        <div className="article">
          <Reveal v="scale" className="article-cover"><img src={yt(p.cover, "maxresdefault")} alt="" onError={imgFallback(p.cover)} /></Reveal>
          <div className="prose">
            {p.body.map((b, k) => b.h ? <Reveal as="h2" key={k}>{b.h}</Reveal>
              : b.quote ? <Reveal as="blockquote" v="left" key={k}>“{b.quote}”</Reveal>
              : <Reveal as="p" key={k}>{b.p}</Reveal>)}
          </div>
          <Reveal className="article-foot"><span>Written by <b>Team AKA</b></span><Link to="/blog" className="link-arrow">← Back to all stories</Link></Reveal>
        </div>
      </Section>
      <Section alt>
        <SectionHead eyebrow="Keep Reading" title={<>More <span className="gold">Stories</span></>} />
        <div className="ep-grid">{more.map((x, i) => <Reveal key={x.slug} d={i + 1}><PostCard post={x} /></Reveal>)}</div>
      </Section>
      <Section><Cta /></Section>
    </>
  );
}

/* ---------- About ---------- */
function Timeline() {
  const ref = useRef(null), line = useRef(null);
  useScrollFrame(() => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    line.current.style.transform = `translateX(-50%) scaleY(${clamp((window.innerHeight * 0.6 - r.top) / r.height)})`;
  });
  return (
    <div className="timeline" ref={ref}>
      <span className="t-line" ref={line} />
      {D.TIMELINE.map((t, i) => (
        <Reveal key={t.title} v={i % 2 ? "right" : "left"} className="t-item">
          <small>{t.when}</small><h3>{t.title}</h3><p>{t.text}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function About() {
  return (
    <>
      <PageHero eyebrow="About Us" bg="ABOUT" title={<>Our <Brush>Story</Brush></>}
        lead="A podcast that asks questions, listens closely and gives every guest's story the space it deserves." crumbs={[{ label: "About" }]} />
      <Section style={{ paddingTop: 20 }}>
        <div className="split-layout">
          <SplitMedia alt="AKA Podcast logo" />
          <Reveal v="right">
            <span className="eyebrow">What Is AKA?</span>
            <h2 className="h-lg" style={{ margin: "14px 0 22px" }}><span className="gold">A</span>tithi <span className="gold">K</span>ab <span className="gold">A</span>aoge</h2>
            <p>AKA Podcast is a long-form conversation show where we invite creators, entrepreneurs, artists and changemakers to take a seat in our chair. We believe that <strong style={{ color: "var(--cream)" }}>every guest has a story worth hearing.</strong></p>
            <p>Our name says it all. In India, waiting for a guest feels like a celebration: "Atithi kab aaoge?" ("When will you come, dear guest?"). We welcome every guest the same way, with tea, an open heart and no rush.</p>
            <p>Our tagline is <strong style={{ color: "var(--gold)" }}>"Every Conversation Holds a Story"</strong> (Har Baat Mein Ek Kahani), because even the smallest moment has a whole journey behind it. It just needs someone to ask and listen.</p>
          </Reveal>
        </div>
      </Section>
      <Section tight>
        <Stats items={[
          { n: CHANNEL.videos, suffix: "+", label: "Videos" }, { n: CHANNEL.subscribers, suffix: "+", label: "Subscribers" },
          { n: EPISODES.length, label: "Featured Guests" }, { raw: "∞", label: "Stories to Tell" },
        ]} />
      </Section>
      <Section>
        <div className="split-layout" style={{ alignItems: "start" }}>
          <Reveal v="left"><span className="eyebrow">Mission</span><h2 className="h-lg" style={{ margin: "14px 0 22px" }}>Give Every Story <span className="gold">a Stage</span></h2>
            <p>Our mission is to discover and amplify inspiring people whose journeys rarely make the headlines, and to share their stories in a way that is honest, warm and genuinely useful to our viewers.</p></Reveal>
          <Reveal v="right"><span className="eyebrow">Vision</span><h2 className="h-lg" style={{ margin: "14px 0 22px" }}>A Library of <span className="gold">Real Lives</span></h2>
            <p>We want AKA to become a library of real Indian stories, a place where anyone looking for inspiration, guidance or simply a good conversation can find someone who has walked the path before them.</p></Reveal>
        </div>
      </Section>
      <Team />
      <Section>
        <SectionHead center eyebrow="The Meaning of Our Logo" title={<>The Story <span className="gold">Hidden in Our Logo</span></>}
          lead="Black, gold and cream. Every colour and every element was chosen with intention." />
        <FCards items={D.LOGO_MEANING} cols={4} />
      </Section>
      <Section>
        <SectionHead center eyebrow="Our Values" title={<>What We <span className="gold">Stand For</span></>} />
        <FCards items={D.VALUES} numbered cols={3} />
      </Section>
      <Section alt>
        <SectionHead center eyebrow="Our Journey So Far" title={<>The AKA <span className="gold">Timeline</span></>} />
        <Timeline />
        <Reveal className="center"><Link to="/episodes" className="btn btn--gold magnetic">Watch All Episodes</Link></Reveal>
      </Section>
      <Section><ScrollQuote words={["Stories", "make", "the", "world", "*smaller", "and", "our", "hearts", "*bigger."]} cite="— Team AKA" /></Section>
      <Section tight><Cta /></Section>
      <Section tight style={{ padding: "80px 0 60px" }}><SubscribeBox /></Section>
    </>
  );
}

/* ---------- Forms ---------- */
function useFormSubmit(subject, initial) {
  const [form, setForm] = useState(initial);
  const [sending, setSending] = useState(false);
  const toast = useToast();
  const bind = (k) => ({ value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) });
  const submit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      if (CONTACT.email?.value) {
        const body = Object.entries(form).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
        window.location.href = `mailto:${CONTACT.email.value}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        toast("Opening your email app… Thank you! 🙏");
        setForm(initial);
      } else {
        toast("Our form is being set up. Meanwhile, leave a comment on our YouTube channel to reach us! 🎙️");
        window.open(CHANNEL.url, "_blank");
      }
    }, 600);
  };
  return { bind, submit, sending };
}

export function BeGuest() {
  const { bind, submit, sending } = useFormSubmit("AKA Podcast – Guest Application",
    { Type: "I want to be a guest", Name: "", Phone: "", Email: "", City: "", Profession: "", Social: "", Story: "" });
  return (
    <>
      <PageHero eyebrow="Atithi Kab Aaoge?" bg="YOUR TURN" title={<>Now It's <Brush>Your</Brush> Turn!</>}
        lead="The AKA chair is waiting for you. Share your story, or recommend someone whose story the world needs to hear." crumbs={[{ label: "Be a Guest" }]} />
      <Section style={{ paddingTop: 20 }}>
        <SectionHead center eyebrow="The Process" title={<>4 Simple Steps to <span className="gold">Becoming a Guest</span></>} />
        <FCards items={D.GUEST_STEPS} numbered cols={4} />
      </Section>
      <section className="section section--alt" id="apply">
        <div className="container form-wrap">
          <Reveal v="left">
            <span className="eyebrow">Who Are We Looking For?</span>
            <h2 className="h-lg" style={{ margin: "14px 0 22px" }}>We Want Stories, <span className="gold">Not Fame</span></h2>
            <p className="lead">If any of these sound like you, we'd love to hear from you:</p>
            <Checks items={D.LOOKING_FOR} />
          </Reveal>
          <Reveal as="form" v="right" className="form" onSubmit={submit}>
            <h3 className="h-md" style={{ marginBottom: 24 }}>Guest Application</h3>
            <div className="field"><label htmlFor="g-type">What would you like to do?</label>
              <select id="g-type" {...bind("Type")}><option>I want to be a guest</option><option>I want to recommend someone</option></select></div>
            <div className="form-row">
              <div className="field"><label htmlFor="g-name">Full Name *</label><input id="g-name" required placeholder="Your full name" {...bind("Name")} /></div>
              <div className="field"><label htmlFor="g-phone">Phone / WhatsApp *</label><input id="g-phone" required type="tel" placeholder="+91 …" {...bind("Phone")} /></div>
            </div>
            <div className="form-row">
              <div className="field"><label htmlFor="g-email">Email</label><input id="g-email" type="email" placeholder="you@example.com" {...bind("Email")} /></div>
              <div className="field"><label htmlFor="g-city">City</label><input id="g-city" placeholder="e.g. Dehradun" {...bind("City")} /></div>
            </div>
            <div className="field"><label htmlFor="g-prof">Profession / Field *</label><input id="g-prof" required placeholder="Artist, creator, founder, coach…" {...bind("Profession")} /></div>
            <div className="field"><label htmlFor="g-social">Instagram / YouTube link</label><input id="g-social" placeholder="https://instagram.com/…" {...bind("Social")} /></div>
            <div className="field"><label htmlFor="g-story">Tell us your story in brief *</label><textarea id="g-story" required placeholder="Your journey, struggles, achievements… the thing the world should hear." {...bind("Story")} /></div>
            <button className="btn btn--gold magnetic" disabled={sending}>{sending ? "Sending…" : "Submit Application 🎙️"}</button>
            <p className="form-note">Your details stay with the AKA team only. We never spam.</p>
          </Reveal>
        </div>
      </section>
      <Section>
        <SectionHead center eyebrow="Why Join Us" title={<>What You <span className="gold">Get</span> as a Guest</>} />
        <FCards items={D.GUEST_PERKS} cols={3} />
      </Section>
      <Section alt>
        <SectionHead center eyebrow="Guest FAQ" title={<>Before You <span className="gold">Apply</span></>} />
        <Faq items={D.GUEST_FAQ} />
      </Section>
    </>
  );
}

export function Partner() {
  return (
    <>
      <PageHero eyebrow="Partner With Us" bg="PARTNER" title={<>Let's Build <Brush>Something</Brush> Together</>}
        lead="Reach an engaged audience through authentic stories. We partner with brands, businesses and creators who share our love for real conversations."
        crumbs={[{ label: "Partner With Us" }]} />
      <Section tight>
        <Stats items={[
          { n: CHANNEL.videos, suffix: "+", label: "Videos" }, { n: CHANNEL.subscribers, suffix: "+", label: "Subscribers" },
          { n: EPISODES.length, label: "Long-Form Episodes" }, { raw: "1hr+", label: "Average Episode" },
        ]} />
      </Section>
      <Section>
        <SectionHead center eyebrow="Ways to Partner" title={<>Partnership <span className="gold">Options</span></>}
          lead="Flexible formats for businesses of every size, from local cafés to national brands." />
        <FCards items={D.PARTNER_OPTIONS} numbered cols={3} />
      </Section>
      <Section alt>
        <div className="split-layout">
          <SplitMedia alt="AKA Podcast" />
          <Reveal v="right">
            <span className="eyebrow">Why AKA?</span>
            <h2 className="h-lg" style={{ margin: "14px 0 22px" }}>Attention That <span className="gold">Actually Lasts</span></h2>
            <p>People don't skim a one-hour conversation. They sit with it. That's why story-led partnerships on long-form podcasts build real trust, far beyond what a quick ad can do.</p>
            <Checks items={D.PARTNER_WHY} />
            <Link to="/contact" className="btn btn--gold magnetic">Request a Media Kit</Link>
          </Reveal>
        </div>
      </Section>
      <Section>
        <Cta eyebrow="Let's Talk" title={<>Ready to <Brush>Partner</Brush>?</>} text="Tell us about your brand and goals. We'll get back to you with ideas and options that fit."
          buttons={<><Link to="/contact" className="btn btn--gold magnetic">Contact Us</Link><Link to="/episodes" className="btn btn--ghost magnetic">Watch Our Episodes</Link></>} />
      </Section>
    </>
  );
}

export function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" bg="FAQ" title={<>Questions? <Brush>Answers.</Brush></>}
        lead="Everything you want to know about the podcast, our guests, and how to get involved." crumbs={[{ label: "FAQ" }]} />
      <Section style={{ paddingTop: 20 }}>
        <Faq items={D.FAQ} />
        <Cta style={{ marginTop: 80 }} eyebrow="Still Curious?" title={<>Didn't Find <Brush>Your Answer</Brush>?</>}
          text="Send us a message and we'll get back to you as soon as we can."
          buttons={<Link to="/contact" className="btn btn--gold magnetic">Contact Us</Link>} />
      </Section>
    </>
  );
}

const TOPICS = ["General Enquiry", "Sponsorship", "Collaboration", "Guest Recommendation", "Live Event", "Media Kit Request", "Feedback"];

export function Contact() {
  const { bind, submit, sending } = useFormSubmit("AKA Podcast – Contact", { Name: "", Email: "", Phone: "", Topic: TOPICS[0], Message: "" });
  const info = [
    { icon: "▶️", label: "YouTube", value: CHANNEL.handle, href: CHANNEL.url },
    CONTACT.email, CONTACT.whatsapp, CONTACT.instagram,
    { icon: "📍", label: "Location", value: CONTACT.location },
    { icon: "⏰", label: "Response Time", value: "Usually within 2–3 days" },
  ].filter(Boolean);
  return (
    <>
      <PageHero eyebrow="Contact" bg="HELLO" title={<>Let's <Brush>Talk</Brush></>}
        lead="Sponsorships, collaborations, guest recommendations or just a quick hello. We read every message." crumbs={[{ label: "Contact" }]} />
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container form-wrap">
          <Reveal v="left">
            <span className="eyebrow">Get in Touch</span>
            <h2 className="h-lg" style={{ margin: "14px 0 18px" }}>Reach <span className="gold">Out to Us</span></h2>
            <p className="lead">Fill out the form or connect with us through any of the channels below.</p>
            <div className="info-list">
              {info.map((it) => {
                const inner = <><div className="f-icon">{it.icon}</div><div><small>{it.label}</small><b>{it.value}</b></div></>;
                return it.href
                  ? <a key={it.label} className="info-item" href={it.href} target="_blank" rel="noopener">{inner}</a>
                  : <div key={it.label} className="info-item">{inner}</div>;
              })}
            </div>
            <div style={{ marginTop: 28 }}><Socials /></div>
          </Reveal>
          <Reveal as="form" v="right" className="form" onSubmit={submit}>
            <h3 className="h-md" style={{ marginBottom: 24 }}>Send a Message</h3>
            <div className="form-row">
              <div className="field"><label htmlFor="c-name">Name *</label><input id="c-name" required placeholder="Your name" {...bind("Name")} /></div>
              <div className="field"><label htmlFor="c-email">Email *</label><input id="c-email" required type="email" placeholder="you@example.com" {...bind("Email")} /></div>
            </div>
            <div className="form-row">
              <div className="field"><label htmlFor="c-phone">Phone</label><input id="c-phone" type="tel" placeholder="+91 …" {...bind("Phone")} /></div>
              <div className="field"><label htmlFor="c-topic">Subject</label>
                <select id="c-topic" {...bind("Topic")}>{TOPICS.map((o) => <option key={o}>{o}</option>)}</select></div>
            </div>
            <div className="field"><label htmlFor="c-msg">Message *</label><textarea id="c-msg" required placeholder="How can we help you?" {...bind("Message")} /></div>
            <button className="btn btn--gold magnetic" disabled={sending}>{sending ? "Sending…" : "Send Message ✉️"}</button>
          </Reveal>
        </div>
      </section>
      <Section alt>
        <SectionHead center eyebrow="How Can We Help?" title={<>Common Reasons <span className="gold">People Write In</span></>} />
        <FCards items={D.CONTACT_REASONS} cols={3} />
        <Reveal className="center" style={{ marginTop: 40 }}><Link to="/faq" className="link-arrow">Check our FAQ first →</Link></Reveal>
      </Section>
      <Section tight style={{ padding: "80px 0 60px" }}><SubscribeBox /></Section>
    </>
  );
}

export function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title={<>Privacy <Brush>Policy</Brush></>} lead="Your trust matters to us. Here's how we handle your information." crumbs={[{ label: "Privacy Policy" }]} />
      <Section style={{ paddingTop: 10 }}>
        <div className="article prose">
          {D.PRIVACY.map((s) => <Reveal key={s.h}><h2>{s.h}</h2><p>{s.p}</p></Reveal>)}
        </div>
      </Section>
    </>
  );
}

import { useState } from "react";
import { CHANNEL } from "../data.js";
import Reveal from "../components/Reveal.jsx";
import { useToast } from "../components/Toast.jsx";
import { submitForm } from "../components/Form.js";
import { FAQ, Feature, PageHero, SectionHead } from "../components/Sections.jsx";

const STEPS = [
  { icon: "📝", title: "Fill the Form", text: "Tell us a little about yourself and your story. Don't forget to add your social links." },
  { icon: "📞", title: "A Quick Call", text: "Our team will call you for a short chat so we can understand your story properly." },
  { icon: "🎙️", title: "Recording Day", text: "Come to the studio, grab a cup of chai and talk freely. We'll take care of the rest." },
  { icon: "🚀", title: "Episode Goes Live", text: "Your episode goes live on YouTube with a thumbnail and shorts. Share it with the world!" },
];

const LOOKING_FOR = [
  "You've built something from scratch: a business, brand, art form or community",
  "You have a genuine story of struggle and comeback",
  "You work in a unique skill, craft or profession",
  "You're quietly doing meaningful work for society",
  "You're a creator ready to share the truth behind the camera",
  "Your story could give someone else the courage to begin",
];

const PERKS = [
  { icon: "🎥", title: "Professional Production", text: "Multi-camera setup, clean audio and careful editing. You'll look and sound your best." },
  { icon: "✂️", title: "Free Shorts & Clips", text: "We create short clips from your episode that you can share on your own channels." },
  { icon: "📣", title: "Reach a New Audience", text: "Your story reaches our community of viewers who love real, inspiring journeys." },
];

const GUEST_FAQ = [
  { q: "Is there a fee to be a guest?", a: "No. Appearing on AKA is completely free. We look for talent and stories, not money." },
  { q: "Do I need a big following?", a: "Not at all! Some of our best stories came from people the world didn't know yet. You need a story, not followers." },
  { q: "How long is a recording?", a: "Usually one to one-and-a-half hours. From that we create a full episode and several shorts." },
  { q: "Do I need to prepare?", a: "There's no script. We have a short pre-chat to agree on topics. On recording day, just come as you are." },
  { q: "Can I record remotely?", a: "We prefer recording in person for the best experience, but for special cases we're happy to discuss options." },
];

const initial = { name: "", phone: "", email: "", city: "", profession: "", social: "", story: "", type: "I want to be a guest" };

export default function BeAGuest() {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const toast = useToast();
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const result = await submitForm("AKA Podcast – Guest Application", {
        Type: form.type, Name: form.name, Phone: form.phone, Email: form.email, City: form.city,
        Profession: form.profession, Social: form.social, Story: form.story,
      });
      if (result) {
        toast("Thank you! 🙏 Your application has reached us. Team AKA will be in touch soon.");
        setForm(initial);
      } else {
        toast("Our form is being set up. Meanwhile, leave a comment on our YouTube channel to reach us! 🎙️");
        window.open(CHANNEL.url, "_blank");
      }
    } catch {
      toast("Something went wrong. Please try again in a moment.");
    }
    setBusy(false);
  };

  return (
    <>
      <PageHero
        eyebrow="Atithi Kab Aaoge?"
        title={<>Now It's <span className="brush">Your</span> Turn!</>}
        lead="The AKA chair is waiting for you. Share your story, or recommend someone whose story the world needs to hear."
        crumbs={[{ label: "Be a Guest" }]}
      />

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <SectionHead center eyebrow="The Process" title={<>4 Simple Steps to <span className="gold">Becoming a Guest</span></>} />
          <div className="cards-4">
            {STEPS.map((s, i) => <Reveal key={s.title} delay={i + 1} className="f-card"><Feature {...s} num={`0${i + 1}`} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="apply">
        <div className="container form-wrap">
          <Reveal>
            <span className="eyebrow">Who Are We Looking For?</span>
            <h2 className="h-lg" style={{ margin: "14px 0 22px" }}>We Want Stories, <span className="gold">Not Fame</span></h2>
            <p className="lead">If any of these sound like you, we'd love to hear from you:</p>
            <ul className="checks">
              {LOOKING_FOR.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </Reveal>

          <Reveal delay={1} as="form" className="form" onSubmit={onSubmit}>
            <h3 className="h-md" style={{ marginBottom: 24 }}>Guest Application</h3>
            <div className="field">
              <label htmlFor="g-type">What would you like to do?</label>
              <select id="g-type" value={form.type} onChange={set("type")}>
                <option>I want to be a guest</option>
                <option>I want to recommend someone</option>
              </select>
            </div>
            <div className="form-row">
              <div className="field"><label htmlFor="g-name">Full Name *</label><input id="g-name" required value={form.name} onChange={set("name")} placeholder="Your full name" /></div>
              <div className="field"><label htmlFor="g-phone">Phone / WhatsApp *</label><input id="g-phone" required type="tel" value={form.phone} onChange={set("phone")} placeholder="+91 …" /></div>
            </div>
            <div className="form-row">
              <div className="field"><label htmlFor="g-email">Email</label><input id="g-email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" /></div>
              <div className="field"><label htmlFor="g-city">City</label><input id="g-city" value={form.city} onChange={set("city")} placeholder="e.g. Dehradun" /></div>
            </div>
            <div className="field"><label htmlFor="g-prof">Profession / Field *</label><input id="g-prof" required value={form.profession} onChange={set("profession")} placeholder="Artist, creator, founder, coach…" /></div>
            <div className="field"><label htmlFor="g-social">Instagram / YouTube link</label><input id="g-social" value={form.social} onChange={set("social")} placeholder="https://instagram.com/…" /></div>
            <div className="field"><label htmlFor="g-story">Tell us your story in brief *</label><textarea id="g-story" required value={form.story} onChange={set("story")} placeholder="Your journey, struggles, achievements… the thing the world should hear." /></div>
            <button className="btn btn--gold" disabled={busy}>{busy ? "Sending…" : "Submit Application 🎙️"}</button>
            <p className="form-note">Your details stay with the AKA team only. We never spam.</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead center eyebrow="Why Join Us" title={<>What You <span className="gold">Get</span> as a Guest</>} />
          <div className="cards-3">
            {PERKS.map((p, i) => <Reveal key={p.title} delay={i + 1} className="f-card"><Feature {...p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead center eyebrow="Guest FAQ" title={<>Before You <span className="gold">Apply</span></>} />
          <FAQ items={GUEST_FAQ} />
        </div>
      </section>
    </>
  );
}

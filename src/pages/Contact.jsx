import { useState } from "react";
import { Link } from "react-router-dom";
import { CHANNEL, CONTACT } from "../data.js";
import Reveal from "../components/Reveal.jsx";
import { useToast } from "../components/Toast.jsx";
import { submitForm } from "../components/Form.js";
import { Feature, PageHero, SectionHead, SubscribeBox } from "../components/Sections.jsx";
import { Socials } from "../components/Footer.jsx";

const REASONS = [
  { icon: "💼", title: "Sponsorships", text: "Put your brand in front of an engaged audience with authentic, story-led integrations." },
  { icon: "🎙️", title: "Guest Requests", text: "Want to be on the show or recommend someone? We read every single suggestion." },
  { icon: "💬", title: "Feedback", text: "Loved an episode? Have an idea for a topic? We'd genuinely love to hear it." },
];

const initial = { name: "", email: "", phone: "", topic: "General Enquiry", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const toast = useToast();
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const result = await submitForm(`AKA Podcast – ${form.topic}`, {
        Name: form.name, Email: form.email, Phone: form.phone, Topic: form.topic, Message: form.message,
      });
      if (result) {
        toast("Message received! 🙌 We'll get back to you soon.");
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

  const info = [
    { icon: "▶️", label: "YouTube", value: CHANNEL.handle, href: CHANNEL.url },
    CONTACT.email && { icon: "✉️", label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    CONTACT.whatsapp && { icon: "💬", label: "WhatsApp", value: `+${CONTACT.whatsapp}`, href: `https://wa.me/${CONTACT.whatsapp}` },
    CONTACT.instagram && { icon: "📸", label: "Instagram", value: CONTACT.instagram.replace(/https?:\/\/(www\.)?/, ""), href: CONTACT.instagram },
    { icon: "📍", label: "Location", value: CONTACT.location },
    { icon: "⏰", label: "Response Time", value: "Usually within 2–3 days" },
  ].filter(Boolean);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let's <span className="brush">Talk</span></>}
        lead="Sponsorships, collaborations, guest recommendations or just a quick hello. We read every message."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container form-wrap">
          <Reveal>
            <span className="eyebrow">Get in Touch</span>
            <h2 className="h-lg" style={{ margin: "14px 0 18px" }}>Reach <span className="gold">Out to Us</span></h2>
            <p className="lead">Fill out the form or connect with us through any of the channels below.</p>
            <div className="info-list">
              {info.map((i) => {
                const inner = (
                  <>
                    <div className="f-icon">{i.icon}</div>
                    <div><small>{i.label}</small><b>{i.value}</b></div>
                  </>
                );
                return i.href ? (
                  <a key={i.label} className="info-item" href={i.href} target="_blank" rel="noopener">{inner}</a>
                ) : (
                  <div key={i.label} className="info-item">{inner}</div>
                );
              })}
            </div>
            <div style={{ marginTop: 28 }}><Socials /></div>
          </Reveal>

          <Reveal delay={1} as="form" className="form" onSubmit={onSubmit}>
            <h3 className="h-md" style={{ marginBottom: 24 }}>Send a Message</h3>
            <div className="form-row">
              <div className="field"><label htmlFor="c-name">Name *</label><input id="c-name" required value={form.name} onChange={set("name")} placeholder="Your name" /></div>
              <div className="field"><label htmlFor="c-email">Email *</label><input id="c-email" required type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" /></div>
            </div>
            <div className="form-row">
              <div className="field"><label htmlFor="c-phone">Phone</label><input id="c-phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="+91 …" /></div>
              <div className="field">
                <label htmlFor="c-topic">Subject</label>
                <select id="c-topic" value={form.topic} onChange={set("topic")}>
                  <option>General Enquiry</option>
                  <option>Sponsorship</option>
                  <option>Collaboration</option>
                  <option>Guest Recommendation</option>
                  <option>Live Event</option>
                  <option>Media Kit Request</option>
                  <option>Feedback</option>
                </select>
              </div>
            </div>
            <div className="field"><label htmlFor="c-msg">Message *</label><textarea id="c-msg" required value={form.message} onChange={set("message")} placeholder="How can we help you?" /></div>
            <button className="btn btn--gold" disabled={busy}>{busy ? "Sending…" : "Send Message ✉️"}</button>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead center eyebrow="How Can We Help?" title={<>Common Reasons <span className="gold">People Write In</span></>} />
          <div className="cards-3">
            {REASONS.map((r, i) => <Reveal key={r.title} delay={i + 1} className="f-card"><Feature {...r} /></Reveal>)}
          </div>
          <Reveal className="center" style={{ marginTop: 40 }}>
            <Link to="/faq" className="link-arrow">Check our FAQ first →</Link>
          </Reveal>
        </div>
      </section>

      <section className="section--tight" style={{ padding: "80px 0 60px" }}><div className="container"><SubscribeBox /></div></section>
    </>
  );
}

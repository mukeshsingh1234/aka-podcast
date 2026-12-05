import { PageHero } from "../components/Sections.jsx";

const SECTIONS = [
  { h: "Information we collect", p: "When you fill out a form on this website (such as the guest application, contact form or newsletter signup), we collect the details you provide, such as your name, phone number, email address, city and message." },
  { h: "How we use it", p: "We use your information only to respond to your message, review guest applications, and send you updates you asked for. We never sell or rent your personal information to anyone." },
  { h: "Embedded videos", p: "Episodes on this website are embedded from YouTube using privacy-enhanced mode. When you play a video, YouTube may collect data according to its own privacy policy." },
  { h: "Your choices", p: "You can ask us at any time to update or delete the information you've shared with us by contacting us through the contact page." },
  { h: "Changes", p: "We may update this policy from time to time. Any changes will be posted on this page." },
];

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title={<>Privacy <span className="brush">Policy</span></>} lead="Your trust matters to us. Here's how we handle your information." crumbs={[{ label: "Privacy Policy" }]} />
      <section className="section" style={{ paddingTop: 10 }}>
        <div className="container article">
          <div className="prose">
            {SECTIONS.map((s) => (
              <div key={s.h}><h2>{s.h}</h2><p>{s.p}</p></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { CHANNEL, CONTACT, EPISODES } from "../data.js";
import { Brand } from "./Header.jsx";
import { FacebookIcon, InstagramIcon, MailIcon, WhatsAppIcon, YouTubeIcon } from "./Icons.jsx";
import { useToast } from "./Toast.jsx";
import { submitForm } from "./Form.js";

export function Socials() {
  const items = [
    { href: CHANNEL.url, icon: <YouTubeIcon />, label: "YouTube" },
    CONTACT.instagram && { href: CONTACT.instagram, icon: <InstagramIcon />, label: "Instagram" },
    CONTACT.facebook && { href: CONTACT.facebook, icon: <FacebookIcon />, label: "Facebook" },
    CONTACT.whatsapp && { href: `https://wa.me/${CONTACT.whatsapp}`, icon: <WhatsAppIcon />, label: "WhatsApp" },
    CONTACT.email && { href: `mailto:${CONTACT.email}`, icon: <MailIcon />, label: "Email" },
  ].filter(Boolean);

  return (
    <div className="socials">
      {items.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label}>{s.icon}</a>
      ))}
    </div>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const toast = useToast();
  const onSubmit = async (e) => {
    e.preventDefault();
    const ok = await submitForm("AKA Podcast – Newsletter signup", { Email: email }).catch(() => false);
    toast(ok ? "You're on the list! We'll let you know when new episodes drop. 🎙️" : "Thanks! For now, subscribe on YouTube to get notified of every new episode.");
    if (!ok) window.open(CHANNEL.subscribe, "_blank");
    setEmail("");
  };
  return (
    <form className="mini-form" onSubmit={onSubmit}>
      <input type="email" required placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" />
      <button className="btn btn--gold btn--sm">Join</button>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>
              Raw and real conversations with creators, entrepreneurs, artists and changemakers.
              Because every guest has a story worth hearing.
            </p>
            <Socials />
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/episodes">All Episodes</Link></li>
              <li><Link to="/guests">Our Guests</Link></li>
              <li><Link to="/shorts">Shorts</Link></li>
              <li><Link to="/blog">Blog & Stories</Link></li>
              <li><Link to="/about">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Latest Episodes</h4>
            <ul>
              {EPISODES.slice(0, 5).map((e) => (
                <li key={e.id}><Link to={`/episodes/${e.slug}`}>{e.guest}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Get Involved</h4>
            <ul>
              <li><Link to="/be-a-guest">Be a Guest</Link></li>
              <li><Link to="/partner">Partner With Us</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Stay Updated</h4>
            <p style={{ margin: "0 0 16px" }}>Get notified when a new story goes live.</p>
            <Newsletter />
            <p style={{ margin: "16px 0 0", fontSize: ".85rem" }}>📍 {CONTACT.location}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} AKA (Atithi Kab Aaoge) Podcast. All rights reserved. · <Link to="/privacy">Privacy Policy</Link></span>
          <span>Every Conversation Holds <b>a Story</b> 🎙️</span>
        </div>
      </div>
    </footer>
  );
}

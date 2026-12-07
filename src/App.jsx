import { useEffect, useRef, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AppProviders } from "./context.jsx";
import { REDUCED } from "./lib.js";
import { Cursor, Curtain, Footer, Header, Loader, ScrollUI, useParallax, usePointerFx } from "./components/layout.jsx";
import Home from "./pages/Home.jsx";
import { Episode, Episodes, Guests, Shorts } from "./pages/Episodes.jsx";
import { About, BeGuest, Blog, Contact, FaqPage, Partner, Post, Privacy } from "./pages/Content.jsx";
import NotFound from "./pages/NotFound.jsx";

const TITLES = {
  "/": "AKA Podcast – Atithi Kab Aaoge | Every Conversation Holds a Story",
  "/episodes": "Episodes | AKA Podcast", "/guests": "Our Guests | AKA Podcast", "/shorts": "Shorts & Highlights | AKA Podcast",
  "/blog": "Stories & Blog | AKA Podcast", "/about": "About Us | AKA Podcast", "/be-a-guest": "Be a Guest | AKA Podcast",
  "/partner": "Partner With Us | AKA Podcast", "/faq": "FAQ | AKA Podcast", "/contact": "Contact | AKA Podcast",
  "/privacy": "Privacy Policy | AKA Podcast",
};

if (typeof history !== "undefined" && "scrollRestoration" in history) history.scrollRestoration = "manual";

export default function App() {
  const location = useLocation();
  const [ready, setReady] = useState(false);
  // the location actually on screen; lags behind `location` while the curtain covers the page
  const [shown, setShown] = useState(location);
  const [stage, setStage] = useState("idle");
  const timers = useRef([]);

  usePointerFx();
  useParallax(shown.pathname);

  useEffect(() => {
    if (location.pathname === shown.pathname) return;
    const swap = () => { setShown(location); window.scrollTo(0, 0); };
    if (REDUCED) { swap(); return; }
    timers.current.forEach(clearTimeout);
    setStage("in");
    timers.current = [
      setTimeout(() => { swap(); setStage("out"); }, 650),
      setTimeout(() => setStage("idle"), 1400),
    ];
  }, [location]); // eslint-disable-line react-hooks/exhaustive-deps

  // links like /#about: once the right page is on screen, smooth-scroll to the element
  useEffect(() => {
    if (!location.hash || location.pathname !== shown.pathname) return;
    const t = setTimeout(() => {
      document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
    }, 80);
    return () => clearTimeout(t);
  }, [location.key, location.hash, location.pathname, shown.pathname]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => { if (TITLES[shown.pathname]) document.title = TITLES[shown.pathname]; }, [shown]);

  return (
    <AppProviders ready={ready}>
      <Loader onDone={() => setReady(true)} />
      <Curtain stage={stage} />
      <Cursor />
      <div className="ambient" aria-hidden="true"><span className="blob b1" /><span className="blob b2" /><span className="blob b3" /></div>
      <ScrollUI />
      <Header />
      <main key={shown.pathname}>
        <Routes location={shown}>
          <Route path="/" element={<Home />} />
          <Route path="/episodes" element={<Episodes />} />
          <Route path="/episodes/:slug" element={<Episode />} />
          <Route path="/guests" element={<Guests />} />
          <Route path="/shorts" element={<Shorts />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Post />} />
          <Route path="/about" element={<About />} />
          <Route path="/be-a-guest" element={<BeGuest />} />
          <Route path="/partner" element={<Partner />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </AppProviders>
  );
}

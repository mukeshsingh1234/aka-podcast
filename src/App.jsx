import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Loader from "./components/Loader.jsx";
import ScrollExtras from "./components/ScrollExtras.jsx";
import { PlayerProvider } from "./components/Player.jsx";
import { ToastProvider } from "./components/Toast.jsx";
import Home from "./pages/Home.jsx";
import Episodes from "./pages/Episodes.jsx";
import EpisodeDetail from "./pages/EpisodeDetail.jsx";
import Guests from "./pages/Guests.jsx";
import Shorts from "./pages/Shorts.jsx";
import Blog from "./pages/Blog.jsx";
import BlogPost from "./pages/BlogPost.jsx";
import About from "./pages/About.jsx";
import BeAGuest from "./pages/BeAGuest.jsx";
import Partner from "./pages/Partner.jsx";
import Faq from "./pages/Faq.jsx";
import Contact from "./pages/Contact.jsx";
import Privacy from "./pages/Privacy.jsx";
import NotFound from "./pages/NotFound.jsx";

const TITLES = {
  "/": "AKA Podcast – Atithi Kab Aaoge | Every Conversation Holds a Story",
  "/episodes": "Episodes | AKA Podcast",
  "/guests": "Our Guests | AKA Podcast",
  "/shorts": "Shorts & Highlights | AKA Podcast",
  "/blog": "Stories & Blog | AKA Podcast",
  "/about": "About Us | AKA Podcast",
  "/be-a-guest": "Be a Guest | AKA Podcast",
  "/partner": "Partner With Us | AKA Podcast",
  "/faq": "FAQ | AKA Podcast",
  "/contact": "Contact | AKA Podcast",
  "/privacy": "Privacy Policy | AKA Podcast",
};

export default function App() {
  const { pathname } = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (TITLES[pathname]) document.title = TITLES[pathname];
  }, [pathname]);

  return (
    <ToastProvider>
      <PlayerProvider>
        <Loader hidden={!loading} />
        <ScrollExtras />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/episodes" element={<Episodes />} />
            <Route path="/episodes/:slug" element={<EpisodeDetail />} />
            <Route path="/guests" element={<Guests />} />
            <Route path="/shorts" element={<Shorts />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/about" element={<About />} />
            <Route path="/be-a-guest" element={<BeAGuest />} />
            <Route path="/partner" element={<Partner />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </PlayerProvider>
    </ToastProvider>
  );
}

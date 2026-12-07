import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Brush, Reveal, Split } from "../components/anim.jsx";

export default function NotFound() {
  useEffect(() => { document.title = "Page not found | AKA Podcast"; }, []);
  return (
    <section className="page-hero" style={{ minHeight: "90vh", display: "grid", placeItems: "center" }}>
      <div className="container center">
        <Reveal as="span" className="eyebrow">404</Reveal>
        <Split as="h1" className="h-xl">This <Brush>Guest</Brush> Got Lost!</Split>
        <Reveal as="p" d={3} className="lead">The page you're looking for isn't here. Let's take you back home.</Reveal>
        <Reveal d={4} style={{ marginTop: 30 }}><Link to="/" className="btn btn--gold magnetic">Back to Home</Link></Reveal>
      </div>
    </section>
  );
}

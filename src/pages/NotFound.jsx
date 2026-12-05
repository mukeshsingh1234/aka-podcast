import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: "80vh", display: "grid", placeItems: "center" }}>
      <div className="container">
        <span className="eyebrow">404</span>
        <h1 className="h-xl">This <span className="brush">Guest</span> Got Lost!</h1>
        <p className="lead">The page you're looking for isn't here. Let's take you back home.</p>
        <Link to="/" className="btn btn--gold" style={{ marginTop: 30 }}>Back to Home</Link>
      </div>
    </section>
  );
}

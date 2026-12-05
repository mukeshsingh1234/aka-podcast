import { Link } from "react-router-dom";
import { FAQS } from "../data.js";
import Reveal from "../components/Reveal.jsx";
import { FAQ, PageHero } from "../components/Sections.jsx";

export default function Faq() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={<>Questions? <span className="brush">Answers.</span></>}
        lead="Everything you want to know about the podcast, our guests, and how to get involved."
        crumbs={[{ label: "FAQ" }]}
      />
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <FAQ items={FAQS} />
          <Reveal className="cta" style={{ marginTop: 80 }}>
            <span className="eyebrow">Still Curious?</span>
            <h2 className="h-lg">Didn't Find <span className="brush">Your Answer</span>?</h2>
            <p>Send us a message and we'll get back to you as soon as we can.</p>
            <div className="btns"><Link to="/contact" className="btn btn--gold">Contact Us</Link></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

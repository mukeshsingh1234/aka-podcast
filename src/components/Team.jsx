import { Reveal, Split } from "./anim.jsx";
import "./Team.css";

// photos live in public/images/; BASE_URL keeps them working on every route (/aka-podcast/...)
const img = (file) => `${import.meta.env.BASE_URL}images/team/${file}`; // edited A4 portraits (originals in images/)

const TEAM = [
  {
    name: "Avinash Yadav", role: "Host", photo: "avinash-yadav.jpg",
    text: "The voice and face of the show — leads conversations and connects with the audience.",
  },
  {
    name: "Gaurav Sharma", role: "Video Editor", photo: "gaurav-sharma.jpg",
    text: "Turns raw footage into sharp, engaging videos with clean cuts, color and sound.",
  },
  {
    name: "Himanshu Parmar", role: "Social Media Manager", photo: "himanshu-parmar.jpg",
    text: "Plans the content calendar, grows our audience and keeps every platform active and on-brand.",
  },
];

export default function Team() {
  return (
    <section id="about" className="team-section section section--alt">
      <div className="container">
        <div className="team-header">
          <Reveal as="span" className="team-tag eyebrow">About Us</Reveal>
          <Split as="h2" className="h-lg">Meet the <span className="gold">Team</span></Split>
          <Reveal as="p" d={2} className="lead">The people behind the content — strategy, editing and the face on camera.</Reveal>
        </div>
        <div className="team-grid">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} d={i + 1}>
              <article className="team-card tilt spot">
                <span className="glare" />
                <div className="team-photo">
                  <img src={img(m.photo)} alt={m.name} loading="lazy" />
                  <span className="team-num">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="team-info">
                  <h3>{m.name}</h3>
                  <span className="team-role">{m.role}</span>
                  <p>{m.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

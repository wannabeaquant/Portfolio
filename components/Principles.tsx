import { principles } from "@/lib/content";

export default function Principles() {
  return (
    <section className="section" id="how" aria-labelledby="how-h">
      <div className="wrap split">
        <div className="split__head split__head--sticky">
          <h2 id="how-h">How I build agents</h2>
          <p>Four habits I keep across Himitsu, Aperture and my own projects, each with the project where it shows.</p>
        </div>
        <ul className="split__body principles">
          {principles.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <p className="small">Seen in {p.see.join(" and ")}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

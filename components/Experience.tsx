import { experience } from "@/lib/content";

export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="xp-h">
      <div className="wrap split">
        <div className="split__head split__head--sticky">
          <h2 id="xp-h">Experience</h2>
        </div>
        <ul className="split__body xp">
          {experience.map((e) => (
            <li key={e.org}>
              <span className="xp__when">{e.when}</span>
              <div>
                <h3>{e.role}</h3>
                <p className="xp__org">{e.org}</p>
                <ul>
                  {e.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

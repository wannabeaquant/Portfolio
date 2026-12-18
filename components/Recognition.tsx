import { recognition } from "@/lib/content";

export default function Recognition() {
  return (
    <section className="section" id="recognition" aria-labelledby="rec-h">
      <div className="wrap split">
        <div className="split__head split__head--sticky">
          <h2 id="rec-h">Recognition</h2>
        </div>
        <ul className="split__body honors">
          {recognition.map((r) => (
            <li key={r.mark}>
              <span className="honors__mark">{r.mark}</span>
              <span>{r.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { commitsByHour, stack } from "@/lib/content";

const total = commitsByHour.reduce((a, b) => a + b, 0);
const inRange = (h: number) => h >= 16 || h <= 2;
const late = commitsByHour.reduce((a, v, h) => (inRange(h) ? a + v : a), 0);
const pct = Math.round((late / total) * 100);
const max = Math.max(...commitsByHour);

export default function Stack() {
  return (
    <section className="section" id="stack" aria-labelledby="stack-h">
      <div className="wrap split">
        <div className="split__head split__head--sticky">
          <h2 id="stack-h">Tools</h2>
          <p>What I reach for most.</p>
        </div>
        <div className="split__body">
          <dl className="stack">
            {stack.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>

          <div className="hours">
            <h3>When I commit</h3>
            <p>
              {total.toLocaleString("en-US")} commits under my name since June 2025, by hour of day in India. About{" "}
              {pct}% land between 4 pm and 3 am. Repositories written by scheduled agents are left out.
            </p>
            <div
              className="bars"
              role="img"
              aria-label={`Commits by hour of day. ${pct} percent of ${total} commits fall between 4 pm and 3 am.`}
            >
              {commitsByHour.map((v, h) => (
                <i
                  key={h}
                  className={inRange(h) ? "on" : undefined}
                  style={{ height: `${Math.max(2, (v / max) * 100)}%` }}
                  title={`${h === 0 ? 12 : h > 12 ? h - 12 : h}${h < 12 ? " am" : " pm"}: ${v} commits`}
                />
              ))}
            </div>
            <div className="bars__axis" aria-hidden="true">
              <span>12 am</span>
              <span>6 am</span>
              <span>12 pm</span>
              <span>6 pm</span>
            </div>
            <p className="bars__key">Commits between 4 pm and 3 am</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.
"use client";

import {
  formatClock,
  formatDuration,
  parseTimeline,
  type Timeline,
  type TimelineSegmentKind,
} from "../content";

const kindLabels: Readonly<Record<TimelineSegmentKind, string>> = {
  work: "Trabalho concentrado",
  break: "Pausa",
  lunch: "Almoço",
  distraction: "Dispersão",
  overtime: "Trabalho em horas extra",
};

const kindOrder: readonly TimelineSegmentKind[] = [
  "work",
  "overtime",
  "distraction",
  "break",
  "lunch",
];

function percent(value: number, timeline: Timeline) {
  return `${((value / timeline.duration) * 100).toFixed(3)}%`;
}

export function ContentTimeline({ source }: { readonly source: string }) {
  let timeline: Timeline;
  try {
    timeline = parseTimeline(source);
  } catch {
    return null;
  }

  const hours: number[] = [];
  for (
    let minute = Math.ceil(timeline.startOfDay / 60) * 60;
    minute <= timeline.startOfDay + timeline.duration;
    minute += 60
  ) {
    hours.push(minute - timeline.startOfDay);
  }
  const usedKinds = kindOrder.filter((kind) =>
    timeline.rows.some((row) => row.minutesByKind[kind] > 0),
  );
  const clock = (offset: number) => formatClock(timeline.startOfDay + offset);

  return (
    <figure className="content-timeline">
      <figcaption>{timeline.title}</figcaption>

      <div className="timeline-frame">
        <div className="timeline-chart" aria-hidden="true">
          <div className="timeline-axis">
            {hours.map((offset) => (
              <span key={offset} style={{ left: percent(offset, timeline) }}>{Math.floor((timeline.startOfDay + offset) / 60)}h</span>
            ))}
          </div>
          {timeline.rows.map((row) => (
            <div className="timeline-row" key={row.label}>
              <span className="timeline-row-label">{row.label}</span>
              <div className="timeline-track">
                {hours.map((offset) => (
                  <i key={offset} className="timeline-hour" style={{ left: percent(offset, timeline) }} />
                ))}
                {row.segments.map((segment) => (
                  <span
                    key={`${segment.start}-${segment.label}`}
                    className={`timeline-segment kind-${segment.kind}`}
                    style={{ left: percent(segment.start, timeline), width: percent(segment.minutes, timeline) }}
                    title={`${clock(segment.start)}–${clock(segment.end)} · ${segment.label}`}
                  />
                ))}
                {timeline.markers.map((marker) => (
                  <i key={marker.label} className="timeline-marker" style={{ left: percent(marker.at, timeline) }} />
                ))}
              </div>
            </div>
          ))}
          <div className="timeline-marker-row">
            {timeline.markers.map((marker) => (
              <span key={marker.label} style={{ left: percent(marker.at, timeline) }}>
                {marker.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <ul className="timeline-legend" aria-label="Legenda">
        {usedKinds.map((kind) => (
          <li key={kind}><span className={`timeline-swatch kind-${kind}`} aria-hidden="true" />{kindLabels[kind]}</li>
        ))}
      </ul>

      <div className="timeline-summaries">
        {timeline.rows.map((row) => (
          <section key={row.label} aria-label={row.label}>
            <strong>{row.label}</strong>
            <p>{row.summary}</p>
            <dl>
              <div className="kind-work">
                <dt>Trabalho concentrado</dt>
                <dd>{formatDuration(row.minutesByKind.work + row.minutesByKind.overtime)}</dd>
              </div>
              <div className="kind-overtime">
                <dt>… dos quais em horas extra</dt>
                <dd>{formatDuration(row.minutesByKind.overtime)}</dd>
              </div>
              <div className="kind-distraction">
                <dt>Dispersão</dt>
                <dd>{formatDuration(row.minutesByKind.distraction)}</dd>
              </div>
            </dl>
          </section>
        ))}
      </div>

      <details className="timeline-details">
        <summary>Ver cronologia detalhada</summary>
        {timeline.rows.map((row) => (
          <div className="markdown-table-wrap" key={row.label} tabIndex={0} role="region" aria-label={`Cronologia: ${row.label}`}>
            <table>
              <caption>{row.label}</caption>
              <thead>
                <tr><th scope="col">Horário</th><th scope="col">Atividade</th><th scope="col">Tipo</th></tr>
              </thead>
              <tbody>
                {row.segments.map((segment) => (
                  <tr key={`${segment.start}-${segment.label}`}>
                    <td>{clock(segment.start)}–{clock(segment.end)}</td>
                    <td>{segment.label}</td>
                    <td>{kindLabels[segment.kind]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </details>
    </figure>
  );
}

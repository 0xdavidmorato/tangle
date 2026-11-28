// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

/**
 * A timeline is content written in Markdown as a fenced `tangle-timeline`
 * block (JSON). This module validates it and resolves every segment to
 * minutes on the day, so any renderer only has to draw the result.
 */

export const TIMELINE_LANGUAGE = "tangle-timeline";

export type TimelineSegmentKind =
  | "work"
  | "break"
  | "lunch"
  | "distraction"
  | "overtime";

const segmentKinds: readonly TimelineSegmentKind[] = [
  "work",
  "break",
  "lunch",
  "distraction",
  "overtime",
];

export interface TimelineSegment {
  readonly kind: TimelineSegmentKind;
  readonly label: string;
  readonly minutes: number;
  /** Minutes since the timeline start. */
  readonly start: number;
  readonly end: number;
}

export interface TimelineRow {
  readonly label: string;
  readonly summary: string;
  readonly segments: readonly TimelineSegment[];
  readonly minutesByKind: Readonly<Record<TimelineSegmentKind, number>>;
}

export interface TimelineMarker {
  readonly label: string;
  /** Minutes since the timeline start. */
  readonly at: number;
}

export interface Timeline {
  readonly title: string;
  /** Minutes since midnight. */
  readonly startOfDay: number;
  readonly duration: number;
  readonly markers: readonly TimelineMarker[];
  readonly rows: readonly TimelineRow[];
}

function fail(message: string): never {
  throw new Error(`Invalid timeline: ${message}`);
}

function text(value: unknown, field: string): string {
  if (typeof value !== "string" || value.trim() === "") fail(`${field} must be a non-empty string.`);
  return value.trim();
}

export function parseClock(value: unknown, field = "time"): number {
  const match = typeof value === "string" ? /^(\d{2}):(\d{2})$/.exec(value) : null;
  const hours = Number(match?.[1]);
  const minutes = Number(match?.[2]);
  if (!match || hours > 23 || minutes > 59) fail(`${field} must use the HH:MM format.`);
  return hours * 60 + minutes;
}

export function formatClock(minutesSinceMidnight: number): string {
  const hours = Math.floor(minutesSinceMidnight / 60) % 24;
  const minutes = minutesSinceMidnight % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function formatDuration(minutes: number): string {
  return `${Math.floor(minutes / 60)}h${String(minutes % 60).padStart(2, "0")}`;
}

export function parseTimeline(source: string): Timeline {
  let data: unknown;
  try {
    data = JSON.parse(source);
  } catch {
    fail("the block must contain valid JSON.");
  }
  if (!data || typeof data !== "object") fail("the block must contain an object.");
  const raw = data as Record<string, unknown>;

  const startOfDay = parseClock(raw.start, "start");
  const endOfDay = parseClock(raw.end, "end");
  const duration = endOfDay - startOfDay;
  if (duration <= 0) fail("end must be after start.");

  const markers = (Array.isArray(raw.markers) ? raw.markers : []).map((marker, index) => {
    const value = marker as Record<string, unknown>;
    const at = parseClock(value?.time, `markers[${index}].time`) - startOfDay;
    if (at < 0 || at > duration) fail(`markers[${index}] is outside the timeline.`);
    return { label: text(value?.label, `markers[${index}].label`), at };
  });

  if (!Array.isArray(raw.rows) || raw.rows.length === 0) fail("rows must not be empty.");
  const rows = raw.rows.map((row, rowIndex) => {
    const value = row as Record<string, unknown>;
    if (!Array.isArray(value?.segments) || value.segments.length === 0) {
      fail(`rows[${rowIndex}].segments must not be empty.`);
    }

    const minutesByKind: Record<TimelineSegmentKind, number> = {
      work: 0, break: 0, lunch: 0, distraction: 0, overtime: 0,
    };
    let cursor = 0;
    const segments = value.segments.map((segment, segmentIndex) => {
      const field = `rows[${rowIndex}].segments[${segmentIndex}]`;
      const item = segment as Record<string, unknown>;
      const kind = item?.kind as TimelineSegmentKind;
      if (!segmentKinds.includes(kind)) fail(`${field}.kind is not supported.`);
      const minutes = item?.minutes;
      if (typeof minutes !== "number" || !Number.isInteger(minutes) || minutes <= 0) {
        fail(`${field}.minutes must be a positive integer.`);
      }
      const start = cursor;
      cursor += minutes;
      if (cursor > duration) fail(`${field} ends after the timeline.`);
      minutesByKind[kind] += minutes;
      return { kind, label: text(item.label, `${field}.label`), minutes, start, end: cursor };
    });

    return {
      label: text(value.label, `rows[${rowIndex}].label`),
      summary: text(value.summary, `rows[${rowIndex}].summary`),
      segments,
      minutesByKind,
    };
  });

  return {
    title: text(raw.title, "title"),
    startOfDay,
    duration,
    markers,
    rows,
  };
}

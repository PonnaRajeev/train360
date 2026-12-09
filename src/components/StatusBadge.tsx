import type { TrainStatus } from "../types.ts";

const CLASS_BY_STATUS: Record<TrainStatus, string> = {
  Arriving: "badge badge--arriving",
  Delayed: "badge badge--delayed",
  Departed: "badge badge--departed",
  "On Time": "badge badge--on-time",
};

export function StatusBadge({ status }: { status: TrainStatus }) {
  return <span className={CLASS_BY_STATUS[status]}>{status}</span>;
}

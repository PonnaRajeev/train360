export type TrainStatus = "Arriving" | "Delayed" | "Departed" | "On Time";

export interface Train {
  /** Unique train identifier, e.g. "T1042". */
  id: string;
  origin: string;
  destination: string;
  /** Scheduled departure, ISO-8601. */
  departure: string;
  status: TrainStatus;
  cars: number;
  locomotives: number;
  speedMph: number;
  commodity: string;
}

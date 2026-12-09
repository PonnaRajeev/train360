import { useMemo, useState } from "react";

import { TrainTable } from "../components/TrainTable.tsx";
import { TRAINS } from "../data/trains.ts";
import { formatNumber } from "../lib/format.ts";
import type { TrainStatus } from "../types.ts";

const STATUS_FILTERS: readonly (TrainStatus | "All")[] = [
  "All",
  "On Time",
  "Arriving",
  "Delayed",
  "Departed",
];

export function Dashboard() {
  const [filter, setFilter] = useState<TrainStatus | "All">("All");

  const visible = useMemo(
    () =>
      filter === "All" ? TRAINS : TRAINS.filter((t) => t.status === filter),
    [filter]
  );

  const totalCars = TRAINS.reduce((sum, train) => sum + train.cars, 0);
  const onTime = TRAINS.filter((train) => train.status === "On Time").length;
  const delayed = TRAINS.filter((train) => train.status === "Delayed").length;

  return (
    <main className="page">
      <header className="masthead">
        <h1>Active Trains</h1>
        <p className="muted">
          Real-time visibility into trains on the network. Sample data only.
        </p>
      </header>

      <section aria-label="Summary" className="kpis">
        <article className="kpi">
          <h2>Active Trains</h2>
          <p className="kpi__value">{formatNumber(TRAINS.length)}</p>
        </article>
        <article className="kpi">
          <h2>On Time</h2>
          <p className="kpi__value">{formatNumber(onTime)}</p>
        </article>
        <article className="kpi">
          <h2>Delayed</h2>
          <p className="kpi__value">{formatNumber(delayed)}</p>
        </article>
        <article className="kpi">
          <h2>Total Cars</h2>
          <p className="kpi__value">{formatNumber(totalCars)}</p>
        </article>
      </section>

      <section className="card" aria-labelledby="trains-heading">
        <div className="card__header">
          <h2 id="trains-heading">
            {filter === "All" ? "All trains" : `${filter} trains`} (
            {formatNumber(visible.length)})
          </h2>
          <label className="filter">
            <span>Status</span>
            <select
              value={filter}
              onChange={(event) => {
                setFilter(event.target.value as TrainStatus | "All");
              }}
            >
              {STATUS_FILTERS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
        </div>
        <TrainTable trains={visible} />
      </section>
    </main>
  );
}

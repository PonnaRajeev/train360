import { Link, useParams } from "react-router-dom";

import { StatusBadge } from "../components/StatusBadge.tsx";
import { findTrain } from "../data/trains.ts";
import { formatDateTime, formatNumber } from "../lib/format.ts";

export function TrainDetails() {
  const { id = "" } = useParams();
  const train = findTrain(id);

  if (!train) {
    return (
      <main className="page">
        <Link className="back" to="/">
          ← Back to Active Trains
        </Link>
        <h1>Train not found</h1>
        <p className="muted">No train matches the identifier “{id}”.</p>
      </main>
    );
  }

  return (
    <main className="page">
      <Link className="back" to="/">
        ← Back to Active Trains
      </Link>
      <header className="masthead">
        <h1>
          Train <span className="id">{train.id}</span>
        </h1>
        <StatusBadge status={train.status} />
      </header>

      <section className="card">
        <dl className="details">
          <div>
            <dt>Origin</dt>
            <dd>{train.origin}</dd>
          </div>
          <div>
            <dt>Destination</dt>
            <dd>{train.destination}</dd>
          </div>
          <div>
            <dt>Departure</dt>
            <dd>{formatDateTime(train.departure)}</dd>
          </div>
          <div>
            <dt>Commodity</dt>
            <dd>{train.commodity}</dd>
          </div>
          <div>
            <dt>Locomotives</dt>
            <dd>{formatNumber(train.locomotives)}</dd>
          </div>
          <div>
            <dt>Cars</dt>
            <dd>{formatNumber(train.cars)}</dd>
          </div>
          <div>
            <dt>Speed</dt>
            <dd>{formatNumber(train.speedMph)} mph</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}

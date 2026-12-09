import { Link } from "react-router-dom";

import { StatusBadge } from "./StatusBadge.tsx";
import type { Train } from "../types.ts";
import { formatDateTime, formatNumber } from "../lib/format.ts";

export function TrainTable({ trains }: { trains: readonly Train[] }) {
  if (trains.length === 0) {
    return (
      <p className="empty" role="status">
        No trains match the current filter.
      </p>
    );
  }

  return (
    <div className="table-scroll">
      <table className="table">
        <caption className="sr-only">Active trains</caption>
        <thead>
          <tr>
            <th scope="col">Train</th>
            <th scope="col">Origin</th>
            <th scope="col">Destination</th>
            <th scope="col">Departure</th>
            <th scope="col">Status</th>
            <th scope="col" className="numeric">
              Cars
            </th>
            <th scope="col" className="numeric">
              Speed
            </th>
          </tr>
        </thead>
        <tbody>
          {trains.map((train) => (
            <tr key={train.id}>
              <td>
                <Link to={`/trains/${train.id}`}>{train.id}</Link>
              </td>
              <td>{train.origin}</td>
              <td>{train.destination}</td>
              <td>{formatDateTime(train.departure)}</td>
              <td>
                <StatusBadge status={train.status} />
              </td>
              <td className="numeric">{formatNumber(train.cars)}</td>
              <td className="numeric">{formatNumber(train.speedMph)} mph</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

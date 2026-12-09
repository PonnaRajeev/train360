import { Route, Routes } from "react-router-dom";

import { Dashboard } from "./pages/Dashboard.tsx";
import { TrainDetails } from "./pages/TrainDetails.tsx";

/** Routes only; the router itself is provided by the entry point or tests. */
export function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/trains/:id" element={<TrainDetails />} />
    </Routes>
  );
}

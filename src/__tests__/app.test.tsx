import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { App } from "../App.tsx";

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

describe("App", () => {
  it("renders the dashboard summary", () => {
    renderAt("/");

    expect(
      screen.getByRole("heading", { level: 1, name: "Active Trains" })
    ).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
  });

  it("filters trains by status", async () => {
    const user = userEvent.setup();
    renderAt("/");

    await user.selectOptions(screen.getByLabelText("Status"), "Delayed");

    expect(
      screen.getByRole("heading", { name: /Delayed trains/ })
    ).toBeInTheDocument();
    expect(screen.getAllByRole("row").length).toBeGreaterThan(1);
  });

  it("shows train details for a known id", () => {
    renderAt("/trains/T1042");

    expect(screen.getByRole("heading", { name: /T1042/ })).toBeInTheDocument();
  });

  it("shows a not-found message for an unknown id", () => {
    renderAt("/trains/UNKNOWN");

    expect(
      screen.getByRole("heading", { name: "Train not found" })
    ).toBeInTheDocument();
  });
});

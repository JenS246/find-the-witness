import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App";
import { cases } from "./data/cases";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("gameplay", () => {
  it("explains a wrong answer with one conflicting fact and keeps play open", async () => {
    const user = userEvent.setup();
    render(<App random={() => 0} />);

    const wrong = cases[0].people.find((person) => person.id === "a2");
    await user.click(screen.getByRole("button", { name: new RegExp(`^${wrong.name}\\.`) }));

    expect(screen.getByText("Not this person: was inside.")).toBeVisible();
    expect(screen.getByRole("button", { name: /Mara\./ })).toBeEnabled();
    expect(screen.queryByRole("button", { name: "Deal Another Case" })).not.toBeInTheDocument();
  });

  it("shows the stamp, explanation, and progression after the correct answer", async () => {
    const user = userEvent.setup();
    render(<App random={() => 0} />);

    await user.click(screen.getByRole("button", { name: /Mara\./ }));
    expect(screen.getByText(/Witness\s*Found/i)).toBeVisible();
    expect(screen.getByText("Outside + 10:30 AM + Neighbor")).toBeVisible();
    expect(screen.getByText("Next step: verify the witness’s information.")).toBeVisible();
    expect(screen.getByRole("button", { name: "Deal Another Case" })).toBeVisible();
  });

  it("supports keyboard selection of a full witness card", async () => {
    const user = userEvent.setup();
    render(<App random={() => 0} />);
    const answer = screen.getByRole("button", { name: /Mara\./ });

    answer.focus();
    expect(answer).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(screen.getByText(/Witness\s*Found/i)).toBeVisible();
  });

  it("deals an unplayed case directly after completion", async () => {
    const user = userEvent.setup();
    render(<App random={() => 0} />);
    await user.click(screen.getByRole("button", { name: /Mara\./ }));
    await user.click(screen.getByRole("button", { name: "Deal Another Case" }));

    expect(screen.getByRole("heading", { name: "The Parking Lot Bump" })).toBeVisible();
    expect(screen.queryByRole("heading", { name: "The Falling Flowerpot" })).not.toBeInTheDocument();
  });
});

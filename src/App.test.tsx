import "@testing-library/jest-dom/vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

const button = (name: string | RegExp) => screen.getByRole("button", { name });

function mockClipboard(writeText: () => Promise<void>) {
  const mock = vi.fn(writeText);
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText: mock },
  });
  return mock;
}

describe("Tech Stack Picker", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(cleanup);

  it("opens on the Interface layer and switches layers from the stack", () => {
    render(<App />);
    expect(button(/^Interface,/)).toHaveAttribute("aria-current", "true");
    expect(
      screen.getByRole("heading", { name: "Interface" }),
    ).toBeInTheDocument();

    fireEvent.click(button(/^Data,/));
    expect(button(/^Data,/)).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("heading", { name: "Data" })).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Interface" }),
    ).not.toBeInTheDocument();
  });

  it("moves focus to the next layer's heading", () => {
    render(<App />);
    fireEvent.click(button(/^Next layer: Client logic/));
    expect(screen.getByRole("heading", { name: "Client logic" })).toHaveFocus();
  });

  it("replaces single picks, fills the stack, and clears it", () => {
    render(<App />);
    fireEvent.click(button("React"));
    expect(button("React")).toHaveAttribute("aria-pressed", "true");
    expect(button("Interface, 1 picked")).toHaveTextContent("React");

    fireEvent.click(button("Next.js"));
    expect(button("React")).toHaveAttribute("aria-pressed", "false");
    expect(button("Interface, 1 picked")).toHaveTextContent("Next.js");

    fireEvent.click(button("Clear all"));
    expect(button("Interface, 0 picked")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /review stack/i }),
    ).not.toBeInTheDocument();
  });

  it("searches across every layer", () => {
    render(<App />);
    const search = screen.getByRole("textbox", { name: "Search technologies" });
    fireEvent.change(search, { target: { value: "serverless" } });
    expect(button("AWS Lambda")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Infrastructure" }),
    ).toBeInTheDocument();

    fireEvent.change(search, { target: { value: "zzzz" } });
    expect(screen.getByRole("status")).toHaveTextContent("Nothing matches");
  });

  it("reviews the stack, removes picks, and returns with the rest intact", () => {
    render(<App />);
    fireEvent.click(button("React"));
    fireEvent.click(button("Tailwind CSS"));
    fireEvent.click(button("Review stack (2)"));

    expect(screen.getByRole("heading", { name: "Your stack" })).toHaveFocus();
    expect(
      screen.getByText(/2 technologies across 1 of 8 layers/),
    ).toBeInTheDocument();
    expect(screen.getByText("Huge ecosystem")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Open React website" }),
    ).toHaveAttribute("href", "https://react.dev");

    fireEvent.click(button("Remove Tailwind CSS"));
    fireEvent.click(button("Back to picker"));
    expect(
      screen.getByRole("heading", { name: "Tech Stack Picker" }),
    ).toHaveFocus();
    expect(button("React")).toHaveAttribute("aria-pressed", "true");
    expect(button("Tailwind CSS")).toHaveAttribute("aria-pressed", "false");
  });

  it("copies a Mermaid prompt with technology images", async () => {
    const writeText = mockClipboard(() => Promise.resolve());
    render(<App />);
    fireEvent.click(button("React"));
    fireEvent.click(button("Review stack (1)"));
    fireEvent.click(button("Copy Mermaid prompt"));

    expect(await screen.findByText("Copied")).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("flowchart LR"),
    );
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining(
        "React: image URL https://cdn.simpleicons.org/react.",
      ),
    );
  });

  it("says so when the clipboard is blocked", async () => {
    mockClipboard(() => Promise.reject(new Error("denied")));
    render(<App />);
    fireEvent.click(button("React"));
    fireEvent.click(button("Review stack (1)"));
    fireEvent.click(button("Copy image prompt"));
    expect(
      await screen.findByText(/allow clipboard access/i),
    ).toBeInTheDocument();
  });

  it("restores picks saved by earlier versions and drops retired ones", () => {
    window.localStorage.setItem(
      "tech-stack-picker:v1",
      JSON.stringify({
        "relational-database": ["postgresql"],
        "product-analytics": ["june"],
      }),
    );
    render(<App />);
    const nav = screen.getByRole("navigation", { name: "Layers" });
    expect(
      within(nav).getByRole("button", { name: "Data, 1 picked" }),
    ).toHaveTextContent("PostgreSQL");
    expect(button("Services, 0 picked")).toBeInTheDocument();
  });
});

import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import {
  Badge,
  Breadcrumb,
  Card,
  SectionBar,
  buttonClass,
  levelBadgeClass,
} from "./ui";

describe("buttonClass", () => {
  it("defaults to the primary variant", () => {
    expect(buttonClass()).toContain("bg-brand-orange");
  });

  it("returns distinct classes per variant", () => {
    expect(buttonClass("book")).toContain("bg-brand-green");
    expect(buttonClass("secondary")).toContain("bg-brand-blue");
    expect(buttonClass("outline")).toContain("border-brand-blue");
    expect(buttonClass("ghost")).toContain("border-transparent");
  });

  it("appends extra classes", () => {
    expect(buttonClass("primary", "w-full")).toMatch(/w-full$/);
  });

  it("keeps the shared base classes on every variant", () => {
    for (const variant of [
      "primary",
      "book",
      "secondary",
      "outline",
      "ghost",
    ] as const) {
      expect(buttonClass(variant)).toContain("disabled:opacity-50");
      expect(buttonClass(variant)).toContain("focus:ring-2");
    }
  });
});

describe("levelBadgeClass", () => {
  it("maps every course level to a badge class", () => {
    expect(levelBadgeClass.BEGINNER).toContain("brand-green");
    expect(levelBadgeClass.INTERMEDIATE).toContain("brand-orange");
    expect(levelBadgeClass.ADVANCED).toContain("brand-red");
  });
});

describe("Badge", () => {
  it("renders its children", () => {
    render(<Badge>Bestätigt</Badge>);
    expect(screen.getByText("Bestätigt")).toBeInTheDocument();
  });

  it("merges custom classes with the base styling", () => {
    render(<Badge className="bg-brand-green/15">Anfänger</Badge>);
    const badge = screen.getByText("Anfänger");
    expect(badge).toHaveClass("bg-brand-green/15");
    expect(badge).toHaveClass("text-xs");
  });
});

describe("Card", () => {
  it("renders children inside a bordered panel", () => {
    render(<Card className="p-4">Inhalt</Card>);
    const card = screen.getByText("Inhalt");
    expect(card).toHaveClass("border-line", "p-4");
  });
});

describe("SectionBar", () => {
  it("renders as a heading with the blue bar styling", () => {
    render(<SectionBar>Termine</SectionBar>);
    const heading = screen.getByRole("heading", { name: "Termine" });
    expect(heading).toHaveClass("bg-brand-blue");
  });
});

describe("Breadcrumb", () => {
  const items = [
    { label: "Start", to: "/" },
    { label: "Katalog", to: "/kurse" },
    { label: "React Grundlagen" },
  ];

  function renderBreadcrumb() {
    return render(
      <MemoryRouter>
        <Breadcrumb items={items} />
      </MemoryRouter>,
    );
  }

  it("is exposed as breadcrumb navigation", () => {
    renderBreadcrumb();
    expect(
      screen.getByRole("navigation", { name: "Breadcrumb" }),
    ).toBeInTheDocument();
  });

  it("links intermediate items and leaves the current page as text", () => {
    renderBreadcrumb();
    const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
    const links = within(nav).getAllByRole("link");
    expect(links.map((l) => l.textContent)).toEqual(["Start", "Katalog"]);
    expect(links[1]).toHaveAttribute("href", "/kurse");
    const current = screen.getByText("React Grundlagen");
    expect(current.tagName).toBe("SPAN");
  });

  it("renders one separator between each pair of items", () => {
    const { container } = renderBreadcrumb();
    expect(container.querySelectorAll("[aria-hidden]")).toHaveLength(
      items.length - 1,
    );
  });
});

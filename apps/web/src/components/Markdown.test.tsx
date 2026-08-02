import { render, screen } from "@testing-library/react";

import { Markdown } from "./Markdown";

describe("Markdown", () => {
  it("renders paragraphs", () => {
    render(<Markdown>{"Ein einfacher Absatz."}</Markdown>);
    expect(screen.getByText("Ein einfacher Absatz.")).toBeInTheDocument();
  });

  it("downgrades markdown headings to fit the page hierarchy", () => {
    render(<Markdown>{"# Titel\n\n## Abschnitt\n\n### Detail"}</Markdown>);
    // h1 and h2 both map to h3, h3 maps to h4.
    expect(
      screen.getByRole("heading", { level: 3, name: "Titel" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Abschnitt" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 4, name: "Detail" }),
    ).toBeInTheDocument();
  });

  it("renders lists", () => {
    render(<Markdown>{"- eins\n- zwei\n\n1. drei"}</Markdown>);
    expect(screen.getByText("eins")).toBeInTheDocument();
    expect(screen.getAllByRole("list")).toHaveLength(2);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("opens links in a new tab with rel=noreferrer", () => {
    render(<Markdown>{"[Anthropic](https://anthropic.com)"}</Markdown>);
    const link = screen.getByRole("link", { name: "Anthropic" });
    expect(link).toHaveAttribute("href", "https://anthropic.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer");
  });

  it("renders inline code and bold text", () => {
    render(<Markdown>{"Nutze `pnpm dev` und **wichtig**"}</Markdown>);
    expect(screen.getByText("pnpm dev").tagName).toBe("CODE");
    expect(screen.getByText("wichtig").tagName).toBe("STRONG");
  });

  it("supports GFM tables", () => {
    render(<Markdown>{"| Kurs |\n| --- |\n| React |"}</Markdown>);
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
  });

  it("escapes raw HTML instead of rendering it", () => {
    render(<Markdown>{'<img src="x" onerror="alert(1)" />'}</Markdown>);
    expect(document.querySelector("img")).toBeNull();
  });
});

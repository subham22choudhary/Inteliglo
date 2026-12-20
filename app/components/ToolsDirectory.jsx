"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const TONE_CYCLE = ["purple", "gold", "green"];
const DOT_COLORS = {
  purple: "#6d28d9",
  gold: "#b4820a",
  green: "#15803d",
};

export default function ToolsDirectory({ categories }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const totalCount = useMemo(
    () => categories.reduce((sum, cat) => sum + cat.tools.length, 0),
    [categories]
  );

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories
      .filter((cat) => activeCategory === "All" || cat.name === activeCategory)
      .map((cat) => {
        if (!q) return cat;
        const tools = cat.tools.filter(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            cat.name.toLowerCase().includes(q)
        );
        return { ...cat, tools };
      })
      .filter((cat) => cat.tools.length > 0);
  }, [categories, query, activeCategory]);

  const visibleCount = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.tools.length, 0),
    [filteredCategories]
  );

  return (
    <div>
      <div className="st-directory-controls">
        <div className="st-search-row">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#686873"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${totalCount} free tools & calculators...`}
            className="st-search-input"
            aria-label="Search tools"
          />
          {query ? (
            <button
              type="button"
              className="st-clear-btn"
              onClick={() => setQuery("")}
            >
              Clear
            </button>
          ) : null}
        </div>

        <div className="st-filter-pills" role="tablist" aria-label="Tool categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "All"}
            className={`st-filter-pill${activeCategory === "All" ? " active" : ""}`}
            onClick={() => setActiveCategory("All")}
          >
            All <span className="st-filter-count">{totalCount}</span>
          </button>

          {categories.map((cat, idx) => {
            const tone = TONE_CYCLE[idx % TONE_CYCLE.length];
            const isActive = activeCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`st-filter-pill${isActive ? " active" : ""}`}
                onClick={() => setActiveCategory(cat.name)}
              >
                <span
                  className="st-cat-dot"
                  style={{
                    background: isActive ? "#ffffff" : DOT_COLORS[tone],
                    width: 7,
                    height: 7,
                  }}
                  aria-hidden="true"
                />
                {cat.name.replace(/ Tools$/, "")}
                <span className="st-filter-count">{cat.tools.length}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredCategories.length === 0 ? (
        <div className="st-empty">
          <p>
            No tools matched <strong>&ldquo;{query}&rdquo;</strong>.
          </p>
          <button
            type="button"
            className="st-clear-btn"
            onClick={() => {
              setQuery("");
              setActiveCategory("All");
            }}
          >
            Show all {totalCount} tools
          </button>
        </div>
      ) : (
        filteredCategories.map((category, idx) => {
          const originalIdx = categories.findIndex((c) => c.name === category.name);
          const tone = TONE_CYCLE[(originalIdx >= 0 ? originalIdx : idx) % TONE_CYCLE.length];
          return (
            <div
              className={`ig-category st-tone-${tone}`}
              key={category.name}
              id={category.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
            >
              <div className="ig-category-header">
                <h2 className="ig-category-label">
                  <span
                    className="st-cat-dot"
                    style={{ background: DOT_COLORS[tone] }}
                    aria-hidden="true"
                  />
                  {category.name}
                </h2>
                <span className="st-cat-count">
                  {category.tools.length}{" "}
                  {category.tools.length === 1 ? "tool" : "tools"}
                </span>
              </div>

              <div className="ig-list">
                {category.tools.map((tool) => (
                  <Link
                    href={tool.path}
                    className="ig-item st-tool-card"
                    key={tool.path}
                  >
                    <span>{tool.name}</span>
                    <span className="st-tool-card-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })
      )}

      {visibleCount > 0 && (query || activeCategory !== "All") ? (
        <p style={{ fontSize: 13, color: "var(--st-text-muted)", marginTop: 12 }}>
          Showing {visibleCount} of {totalCount} tools on Subhamtools
        </p>
      ) : null}
    </div>
  );
}

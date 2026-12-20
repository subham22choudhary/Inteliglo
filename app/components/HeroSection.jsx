import fs from "fs";
import path from "path";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import ToolsDirectory from "./ToolsDirectory";
import { toolSEO } from "../lib/seo/tools";

function formatLabel(slug) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function findToolFolders(dir, base = "") {
  let results = [];
  let entries;

  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch (err) {
    console.error("Error reading dir:", dir, err.message);
    return results;
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const fullPath = path.join(dir, entry.name);
    const relPath = base ? `${base}/${entry.name}` : entry.name;
    const pagePath = path.join(fullPath, "page.jsx");

    if (fs.existsSync(pagePath)) {
      results.push({ pagePath, relPath });
    } else {
      results = results.concat(findToolFolders(fullPath, relPath));
    }
  }

  return results;
}

const CATEGORY_NAMES = {
  "air-travel-tools": "Air Travel Tools",
  "developer-tools": "Developer Tools",
  "education-tools": "Education Tools",
  "finance-tools": "Finance Tools",
  "health-tools": "Health Tools",
  "real-estate-tools": "Real Estate Tools",
  "realestate-tools": "Real Estate Tools",
  "transport-tools": "Transport Tools",
  "utility-tools": "Utility Tools",
};

function getCategoryFromPath(relPath) {
  const categorySlug = relPath.split("/")[0];
  return CATEGORY_NAMES[categorySlug] || "Tools";
}

function getTagsData() {
  const toolsDir = path.join(process.cwd(), "app", "tools");
  const toolFolders = findToolFolders(toolsDir);
  const categoryMap = {};

  for (const { relPath } of toolFolders) {
    const slug = relPath.split("/").pop();
    const seo = toolSEO[slug];
    const category = seo?.category || getCategoryFromPath(relPath);
    const name = seo?.name || formatLabel(slug);
    const toolPath = seo?.path || `/tools/${relPath}`;

    if (!categoryMap[category]) {
      categoryMap[category] = [];
    }

    categoryMap[category].push({ name, path: toolPath });
  }

  return Object.entries(categoryMap)
    .map(([name, tools]) => ({
      name,
      tools: tools.sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export default function HeroSection() {
  const categories = getTagsData();
  const totalTools = categories.reduce((acc, c) => acc + c.tools.length, 0);

  return (
    <>
      <SiteHeader />

      <main className="ig">
        <div className="ig-inner">
          <div className="st-hero">
            <div className="st-hero-pill">
              <span className="st-hero-dots" aria-hidden="true">
                <i style={{ background: "#6d28d9" }} />
                <i style={{ background: "#b4820a" }} />
                <i style={{ background: "#15803d" }} />
              </span>
              <span>Subhamtools · Free Online Utilities</span>
            </div>

            <h1 className="st-hero-title">
              Smart tools, <span className="st-accent-word">built clean</span> for everyday work.
            </h1>

            <p className="st-hero-subtitle">
              Fast, no-signup calculators, developer formatters, finance planners, travel helpers, and health utilities — all in one crisp workspace.
            </p>

            <div className="st-hero-stats">
              <span className="st-stat-chip st-stat-chip--purple">
                {totalTools}+ Free Tools
              </span>
              <span className="st-stat-chip st-stat-chip--gold">
                {categories.length} Categories
              </span>
              <span className="st-stat-chip st-stat-chip--green">
                100% Browser-Based
              </span>
            </div>
          </div>

          {categories.length === 0 ? (
            <div className="st-empty">
              <p>No tools found. Please check the app/tools directory.</p>
            </div>
          ) : (
            <ToolsDirectory categories={categories} />
          )}
        </div>
      </main>

      <footer className="st-footer">
        <div className="st-footer-inner">
          <span className="st-footer-brand">
            Subham<span>tools</span> © {new Date().getFullYear()}
          </span>
          <div className="st-footer-links">
            {categories.slice(0, 5).map((cat) => (
              <a
                key={cat.name}
                href={`#${cat.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              >
                {cat.name.replace(/ Tools$/, "")}
              </a>
            ))}
            <Link href="/gods">Chalisas</Link>
          </div>
        </div>
      </footer>
    </>
  );
}

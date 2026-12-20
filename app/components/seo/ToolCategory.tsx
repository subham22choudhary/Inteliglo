import Link from "next/link";

interface ToolCategoryProps {
  category: string;
}

export default function ToolCategory({ category }: ToolCategoryProps) {
  return (
    <nav className="st-tool-nav" aria-label="Tool navigation">
      <Link href="/" className="st-back-link">
        <span aria-hidden="true">←</span>
        <span>All Tools</span>
      </Link>

      <span className="ig-eyebrow">{category}</span>

      <span className="st-tool-brand">
        <strong>Subham</strong>tools
      </span>
    </nav>
  );
}

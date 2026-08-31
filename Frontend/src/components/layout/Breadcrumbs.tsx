import { Link, useRouterState } from "@tanstack/react-router";
import { FiChevronRight, FiHome } from "react-icons/fi";

const labels: Record<string, string> = {
  about: "About",
  "single-prediction": "Single Prediction",
  "batch-prediction": "Batch Prediction",
  "sample-dataset": "Sample Dataset",
};

export function Breadcrumbs() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <li>
          <Link to="/" className="flex items-center gap-1.5 transition-colors hover:text-primary">
            <FiHome className="size-3.5" /> Home
          </Link>
        </li>
        {segments.map((seg) => (
          <li key={seg} className="flex items-center gap-1.5">
            <FiChevronRight className="size-3.5" />
            <span className="font-medium text-foreground">{labels[seg] ?? seg}</span>
          </li>
        ))}
      </ol>
    </nav>
  );
}

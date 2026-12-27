import { Link } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="mb-6 flex overflow-x-auto whitespace-nowrap pb-2" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 text-xs text-muted-foreground">
        <li className="flex items-center">
          <Link to="/" className="flex items-center hover:text-primary transition-colors">
            <Home className="mr-1 size-3" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center space-x-2">
            <ChevronRight className="size-3 shrink-0 opacity-40" />
            {item.to ? (
              <Link to={item.to} className="hover:text-primary transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-foreground">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
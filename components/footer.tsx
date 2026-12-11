import Link from "next/link";
import { Mark } from "@/components/navigation";

const columns = [
  {
    title: "Farms",
    links: [
      { label: "All farms", href: "/marketplace" },
      { label: "Serengeti Coffee Estate", href: "/project/farm-001" },
      { label: "Kenyan Highland Tea", href: "/project/farm-004" },
    ],
  },
  {
    title: "Your account",
    links: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Wallet", href: "/wallet" },
      { label: "Analytics", href: "/analytics" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "How investing works", href: "/#how" },
      { label: "Questions", href: "/#questions" },
      { label: "Email us", href: "mailto:hello@myafricafarm.example" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 py-16 md:px-6">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2 text-foreground">
              <Mark className="h-5 w-5" />
              <span className="text-lg font-medium tracking-tight">MyAfrica Farm</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Fund a coffee, tea or cocoa harvest from $1,000 and follow it from planting to payout.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title} className="md:col-span-2 lg:col-span-2">
              <h2 className="text-sm font-medium text-foreground">{col.title}</h2>
              <ul className="mt-4 space-y-1">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} MyAfrica Farm</p>
          <a href="/credits.html" className="hover:text-foreground">
            Photographs via Wikimedia Commons
          </a>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Cloud } from "lucide-react";

const links = [
  { label: "Overview", href: "/" },
  { label: "Workload Configuration", href: "/workload" },
  { label: "Recommendations", href: "/recommendations" },
  { label: "Cost Comparison", href: "/comparison" },
  { label: "Elasticity Simulator", href: "/simulator" },
  { label: "Saved Scenarios", href: "/scenarios" },
  { label: "How We Decide", href: "/how-we-decide" },
];

export default function Header() {
  return (
    <header className="bg-[#111111] text-white">
      <div className="mx-auto flex min-h-16 max-w-[1440px] items-center px-5 sm:px-8 lg:px-12">
        <Link href="/" className="mr-7 flex shrink-0 items-center gap-2" aria-label="CloudWise overview">
          <span className="flex size-8 items-center justify-center border border-[#d6c45a]">
            <Cloud size={18} />
          </span>
          <span className="text-sm font-bold tracking-[0.12em]">CLOUDWISE</span>
        </Link>
        <nav className="flex min-w-0 flex-1 items-stretch gap-1 overflow-x-auto" aria-label="Primary navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex shrink-0 items-center border-b-2 border-transparent px-3 py-5 text-xs font-medium text-[#d7d7d7] transition-colors hover:border-[#d6c45a] hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

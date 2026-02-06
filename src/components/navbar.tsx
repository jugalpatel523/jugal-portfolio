"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "@/components/container";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur">
      <Container>
        <nav className="flex items-center justify-between py-4 text-white">
          <Link href="/" className="font-semibold tracking-tight">
            Jugal Patel
          </Link>

          <div className="flex gap-2 text-sm">
            {links.map((l) => {
              const active = isActive(pathname, l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={[
                    "rounded-md px-3 py-1.5 transition",
                    active
                      ? "bg-white/10 text-white"
                      : "text-gray-300 hover:bg-white/5 hover:text-white",
                  ].join(" ")}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </Container>
    </header>
  );
}

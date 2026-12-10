"use client";

import Link from "next/link";
import { FileDown } from "lucide-react";
import { ModeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu } from "lucide-react";

const ANCHOR_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
] as const;

export function Navbar() {
  const linkClasses =
    "text-sm font-medium text-muted-foreground transition-colors hover:text-primary";
  const mobileLinkClasses = "text-base font-medium cursor-pointer w-full text-left";

  const coffeeButton = (
    <Link
      href="http://coff.ee/mhsenam"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Button
        variant="default"
        size="sm"
        className="cursor-pointer bg-yellow-400 hover:bg-yellow-300 text-black font-semibold flex items-center gap-1 relative overflow-hidden shadow transition-shadow duration-300 group hover:shadow-2xl hover:shadow-yellow-400/80"
      >
        <span role="img" aria-label="coffee">
          ☕
        </span>{" "}
        Buy me a coffee
        <span className="absolute left-[-75%] top-0 h-full w-1/2 bg-white/40 opacity-0 group-hover:opacity-100 group-hover:animate-shine pointer-events-none rounded-full" />
        <style jsx global>{`
          @keyframes shine {
            0% {
              left: -75%;
              opacity: 0;
            }
            20% {
              opacity: 0.5;
            }
            60% {
              left: 120%;
              opacity: 0.5;
            }
            100% {
              left: 120%;
              opacity: 0;
            }
          }
          .group:hover .group-hover\\:animate-shine {
            animation: shine 1s linear;
          }
        `}</style>
      </Button>
    </Link>
  );

  const navLinks = (
    <>
      {ANCHOR_LINKS.map((link) => (
        <Link key={link.href} href={link.href} className={linkClasses}>
          {link.label}
        </Link>
      ))}
      <Link
        href="/Mohsen-Amini-Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
      >
        <FileDown className="h-4 w-4" />
        Download CV
      </Link>
      <span className="hidden lg:block">{coffeeButton}</span>
    </>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border/60 supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link
          href="/"
          className="font-mono text-sm sm:text-base font-bold tracking-tight flex items-center gap-2.5 group"
        >
          <span className="w-8 h-8 rounded-md flex items-center justify-center bg-primary text-primary-foreground text-sm font-bold border border-primary/50 group-hover:scale-110 transition-transform duration-300">
            {">_"}
          </span>
          <span className="text-foreground">
            <span className="text-primary">~/</span>mhsenam
            <span className="text-primary animate-blink">_</span>
          </span>
        </Link>

        {/* Desktop Navigation (Hidden on smaller screens) */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks}
          <ModeToggle />
        </div>

        {/* Mobile Navigation (Visible on smaller screens) using DropdownMenu */}
        <div className="md:hidden flex items-center space-x-2">
          <ModeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="text-center font-semibold">
                Navigation
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {ANCHOR_LINKS.map((link) => (
                <DropdownMenuItem key={link.href} asChild className={mobileLinkClasses}>
                  <Link href={link.href}>{link.label}</Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem asChild className={mobileLinkClasses}>
                <Link href="/Mohsen-Amini-Resume.pdf" target="_blank" rel="noopener noreferrer">
                  <span className="flex items-center gap-1.5">
                    <FileDown className="h-4 w-4" /> Download CV
                  </span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className={mobileLinkClasses}>
                <Link
                  href="https://www.buymeacoffee.com/mhsenam"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="flex items-center gap-1">
                    ☕ Buy me a coffee
                  </span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}

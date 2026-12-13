"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Remove this when state is added.
const signedIn = true;

function NavItem({
  link,
  children,
  className = "",
}: {
  link: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={link}
      className={`flex h-full items-center justify-center hover:bg-white/10 ${className}`}
    >
      <h2 className="text-primary-foreground p-5 text-2xl font-bold">
        {children}
      </h2>
    </Link>
  );
}

function NavLinks() {
  return (
    <>
      <NavItem link="/voting">Voting</NavItem>
      {signedIn ? (
        <NavItem link="/profile" className="md:ml-auto">
          Profile
        </NavItem>
      ) : (
        <>
          <NavItem link="/login" className="md:ml-auto">
            Login
          </NavItem>
          <NavItem link="/signup">Sign Up</NavItem>
        </>
      )}
    </>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-primary relative flex h-30 items-center">
      <Link href="https://www.aeva.asn.au/" className="relative h-full w-40">
        <Image
          src="/AEVA submark logo - reverse.svg"
          alt="AEVA logo"
          fill
          loading="eager"
          className="object-contain object-left"
        />
      </Link>

      <div className="hidden h-full w-full md:flex">
        <NavLinks />
      </div>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
        className="text-primary-foreground ml-auto p-5 text-3xl md:hidden"
      >
        {isOpen ? "✕" : "☰"}
      </button>

      <div
        onClick={() => setIsOpen(false)}
        className={`bg-primary absolute top-full left-0 z-50 flex w-full flex-col transition-all duration-300 ease-out md:hidden ${
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-4 opacity-0"
        }`}
      >
        <NavLinks />
      </div>
    </nav>
  );
}

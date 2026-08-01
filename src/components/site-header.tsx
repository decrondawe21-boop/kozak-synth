"use client";
import Link from "next/link";
import { useState } from "react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const links = [["Collections", "/collections"], ["Commissions", "/commissions"], ["Purpose", "/purpose"], ["About", "/about"]];
  return (
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="KOZAK SYNTH home">KOZAK<span>{"//"}</span>SYNTH</Link>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">MENU</button>
      <nav className={open ? "nav open" : "nav"} aria-label="Main navigation">
        {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link href="/collections" className="nav-cta" onClick={() => setOpen(false)}>Acquire art ↗</Link>
      </nav>
    </header>
  );
}

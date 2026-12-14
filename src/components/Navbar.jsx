import { useState } from "react";

const links = [
  { label: "Fitur", href: "#features" },
  { label: "Harga", href: "#pricing" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="text-xl font-bold text-white">
          Dev<span className="text-indigo-400">Flow</span>
        </a>

        {/* Menu desktop */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-slate-300 transition hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#pricing"
          className="hidden rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 md:inline-block"
        >
          Coba Gratis
        </a>

        {/* Tombol menu mobile */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Buka atau tutup menu"
          aria-expanded={open}
          className="rounded-md p-2 text-slate-300 hover:text-white md:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* Menu mobile */}
      {open && (
        <ul className="space-y-1 border-t border-white/10 px-6 py-4 md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#pricing"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-lg bg-indigo-500 px-3 py-2 text-center font-semibold text-white"
            >
              Coba Gratis
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}

export default Navbar;

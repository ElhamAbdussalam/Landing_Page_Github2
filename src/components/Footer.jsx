function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-400 sm:flex-row">
        <p>
          © {new Date().getFullYear()} DevFlow. Produk fiktif untuk latihan Git.
        </p>

        <ul className="flex gap-6">
          <li>
            <a href="#features" className="hover:text-white">
              Fitur
            </a>
          </li>
          <li>
            <a href="#pricing" className="hover:text-white">
              Harga
            </a>
          </li>
          <li>
            <a href="https://github.com" className="hover:text-white">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;

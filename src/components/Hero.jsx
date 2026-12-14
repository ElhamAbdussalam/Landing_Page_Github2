function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 py-24 text-center md:py-32">
        <span className="inline-block rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-1 text-sm text-indigo-300">
          Baru: otomatisasi code review
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Kerja lebih cepat,{" "}
          <span className="text-indigo-400">kirim lebih sering</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          DevFlow membantu tim developer mengelola tugas, review kode, dan rilis
          dalam satu tempat, sehingga waktu Anda dipakai untuk membangun, bukan
          berpindah-pindah tools.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#pricing"
            className="w-full rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white transition hover:bg-indigo-400 sm:w-auto"
          >
            Mulai Gratis
          </a>
          <a
            href="#features"
            className="w-full rounded-lg border border-white/15 px-6 py-3 font-semibold text-slate-200 transition hover:bg-white/5 sm:w-auto"
          >
            Lihat Fitur
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;

const plans = [
  {
    name: "Starter",
    price: "Gratis",
    note: "Untuk individu dan proyek kecil",
    features: ["Hingga 3 proyek", "Papan tugas dasar", "Komunitas"],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "Rp99.000",
    note: "per pengguna / bulan",
    features: [
      "Proyek tanpa batas",
      "Code review otomatis",
      "Dukungan prioritas",
    ],
    highlighted: true,
  },
  {
    name: "Team",
    price: "Rp249.000",
    note: "per pengguna / bulan",
    features: ["Semua fitur Pro", "Insight tim", "Akses berbasis peran"],
    highlighted: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="border-t border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Harga yang sederhana
          </h2>
          <p className="mt-4 text-slate-400">
            Mulai gratis, upgrade saat tim Anda tumbuh.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-8 ${
                plan.highlighted
                  ? "border-indigo-400 bg-indigo-500/10"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
              <p className="mt-4 text-4xl font-bold text-white">{plan.price}</p>
              <p className="mt-1 text-sm text-slate-400">{plan.note}</p>

              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {plan.features.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>

              <a
                href="#"
                className={`mt-8 block rounded-lg px-4 py-2 text-center font-semibold transition ${
                  plan.highlighted
                    ? "bg-indigo-500 text-white hover:bg-indigo-400"
                    : "border border-white/15 text-slate-200 hover:bg-white/5"
                }`}
              >
                Pilih {plan.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;

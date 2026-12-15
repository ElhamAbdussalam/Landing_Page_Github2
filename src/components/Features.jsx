const features = [
  {
    icon: "📋",
    title: "Manajemen Tugas",
    description: "Susun, prioritaskan, dan pantau tugas tim dalam satu papan.",
  },
  {
    icon: "🔍",
    title: "Code Review Otomatis",
    description:
      "Dapatkan saran perbaikan sebelum rekan satu tim membuka PR Anda.",
  },
  {
    icon: "🚀",
    title: "Rilis Satu Klik",
    description:
      "Dari merge sampai production tanpa langkah manual yang rawan salah.",
  },
  {
    icon: "📊",
    title: "Insight Tim",
    description:
      "Lihat kecepatan kerja dan hambatan tim lewat dasbor yang jelas.",
  },
  {
    icon: "🔔",
    title: "Notifikasi Pintar",
    description: "Hanya terima kabar yang penting, tanpa banjir notifikasi.",
  },
  {
    icon: "🔒",
    title: "Keamanan Terjamin",
    description: "Akses berbasis peran dan jejak audit untuk setiap perubahan.",
  },
];

function Features() {
  return (
    <section id="features" className="border-t border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Semua yang tim Anda butuhkan
          </h2>
          <p className="mt-4 text-slate-400">
            Satu platform untuk merencanakan, membangun, dan merilis.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-white/10 bg-white/5 p-6"
            >
              <div className="text-3xl">{feature.icon}</div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;

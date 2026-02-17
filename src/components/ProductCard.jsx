import Reveal from "../components/Reveal";

const products = [
  {
    name: "Original Takoyaki",
    desc: "Takoyaki klasik dengan saus khas Jepang.",
    pcs: 8,
    badge: "BEST SELLER",
    items: "Crabstick, Keju, Bakso, Gurita",
    prices: [
      { label: "Non Gurita", price: "10k" },
      { label: "Bebas Isi", price: "15k" },
    ],
  },
  {
    name: "Mentai Takoyaki",
    desc: "Takoyaki creamy dengan saus mentai gurih.",
    pcs: 6,
    badge: "NEW FLAVOR",
    items: "Crabstick, Keju, Bakso, Gurita",
    prices: [
      { label: "Non Gurita (6 pcs)", price: "10k" },
      { label: "Bebas Isi (8 pcs)", price: "15k" },
    ],
  },
];

export default function ProductSection() {
  return (
    <section className="bg-bg py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-primary tracking-[0.3em] text-xs uppercase mb-3">
              Our Menu
            </p>
            <h2 className="text-headline text-3xl md:text-5xl font-bold">
              Menu Arisha Takoyaki
            </h2>
          </div>
        </Reveal>

        {/* Product List */}
        <div className="space-y-10">
          {products.map((product, i) => (
            <Reveal key={i} delay={i * 0.2}>
              <div
                className="
                  group
                  relative
                  border border-primary/20
                  rounded-3xl
                  p-8
                  bg-white
                  transition-all duration-500
                  hover:-translate-y-3
                  hover:shadow-2xl
                "
              >
                <div className="absolute inset-0 rounded-3xl bg-primary/5 opacity-0 group-hover:opacity-100 transition duration-500" />

                {/* Header */}
                <div className="relative flex justify-between items-start mb-5">
                  <h3 className="text-xl md:text-2xl font-semibold text-gray-900">
                    {product.name}
                  </h3>

                  <div className="text-right space-y-1">
                    {product.prices.map((p, idx) => (
                      <div key={idx}>
                        <p className="text-primary font-bold text-lg">{p.price}</p>
                        <p className="text-xs text-gray-500">{p.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <p className="relative text-sm text-gray-600 mb-3">
                  {product.desc}
                </p>

                {/* Items */}
                <p className="relative text-sm text-gray-500 mb-6">
                  <span className="font-semibold text-gray-700">Isi:</span>{" "}
                  {product.items}
                  <span className="ml-2 text-gray-400">({product.pcs} pcs per box)</span>
                </p>

                {/* Footer */}
                <div className="relative flex flex-wrap items-center justify-between gap-4">
                  {product.badge && (
                    <span className="text-xs font-semibold text-primary border border-primary/30 px-4 py-1.5 rounded-full bg-primary/5">
                      🔥 {product.badge}
                    </span>
                  )}

                  <a
                    href={`https://wa.me/6281219400254?text=Halo%20Arisha%20Takoyaki,%20mau%20order%20${product.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex items-center gap-2
                      bg-primary
                      text-white
                      text-sm font-semibold
                      px-6 py-3
                      rounded-full
                      shadow-md
                      transition-all duration-300
                      group-hover:shadow-xl
                      hover:-translate-y-1
                      hover:scale-105
                    "
                  >
                    Pesan Sekarang
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Note */}
        <Reveal delay={0.4}>
          <div className="mt-14 bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center">
            <p className="text-headline font-semibold mb-2">
              Custom Isi Tersedia
            </p>
            <p className="text-sm text-paragraph">
              Bisa pilih 1 jenis isi: Crabstick, Keju, Bakso, atau Gurita.
              <br />
              <span className="text-secondary font-semibold">
                * Full Gurita mengikuti harga masing-masing box
              </span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

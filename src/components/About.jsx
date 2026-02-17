import { FaFish, FaFire, FaHeart } from "react-icons/fa";
import Reveal from "../components/Reveal";

export default function About() {
  return (
    <section className="bg-bg py-20 px-6 md:px-16">
      <div className="max-w-5xl mx-auto text-center">

        <Reveal>
          <p className="text-primary tracking-[0.3em] text-xs md:text-sm uppercase mb-4">
            Our Story
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-headline text-3xl md:text-5xl font-bold mb-8">
            Cerita di Balik Arisha Takoyaki
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="text-paragraph leading-relaxed md:text-lg max-w-3xl mx-auto">
            Arisha Takoyaki lahir dari kecintaan pada street food Jepang yang hangat
            dan penuh karakter. Kulit crispy di luar, lembut di dalam, dengan saus
            yang lumer sempurna. Dibuat fresh saat dipesan.
          </p>
        </Reveal>

        {/* Value Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 items-stretch">

          <Reveal delay={0.3} className="h-full">
            <div className="h-full flex flex-col p-8 rounded-2xl border border-primary/20 bg-white
              hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <FaFish className="text-4xl text-primary mx-auto mb-4" />
              <h3 className="text-gray-900 font-semibold text-lg mb-2">
                Premium Ingredients
              </h3>
              <p className="text-gray-600 text-sm flex-grow">
                Bahan pilihan berkualitas untuk rasa konsisten.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.4} className="h-full">
            <div className="h-full flex flex-col p-8 rounded-2xl border border-primary/20 bg-white
              hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <FaFire className="text-4xl text-secondary mx-auto mb-4" />
              <h3 className="text-gray-900 font-semibold text-lg mb-2">
                Freshly Cooked
              </h3>
              <p className="text-gray-600 text-sm flex-grow">
                Dibuat langsung saat dipesan agar tetap hangat.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.5} className="h-full">
            <div className="h-full flex flex-col p-8 rounded-2xl border border-primary/20 bg-white
              hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <FaHeart className="text-4xl text-tertiary mx-auto mb-4" />
              <h3 className="text-gray-900 font-semibold text-lg mb-2">
                Made With Care
              </h3>
              <p className="text-gray-600 text-sm flex-grow">
                Dibuat dengan perhatian dan rasa.
              </p>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}

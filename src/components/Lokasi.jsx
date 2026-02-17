export default function Lokasi() {
  return (
    <section className="bg-bg py-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-primary tracking-[0.3em] text-xs uppercase mb-3">
            Our Location
          </p>
          <h2 className="text-headline text-3xl md:text-5xl font-bold">
            Lokasi Arisha Takoyaki
          </h2>
          <p className="text-paragraph mt-4 max-w-2xl mx-auto">
            Datang langsung dan nikmati takoyaki hangat langsung dari panggangan 🔥
          </p>
        </div>

        {/* Map */}
        <div className="rounded-2xl overflow-hidden shadow-xl border border-stroke hover:shadow-2xl transition duration-300">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d247.55549503514789!2d107.80229344940481!3d-6.904004435906872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68db230aa4ef95%3A0x4720bac2987906a4!2sEca!5e0!3m2!1sid!2sid!4v1771228644484!5m2!1sid!2sid"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Location Note */}
        <div className="mt-8 bg-white border border-primary/20 rounded-2xl p-8 text-center shadow-md hover:shadow-lg transition duration-300">
          <p className="text-headline font-semibold mb-3 text-lg">
            Patokan Lokasi
          </p>
          <p className="text-paragraph text-sm md:text-base">
            📍 Depan Toko Eca
          </p>
        </div>

      </div>
    </section>
  );
}

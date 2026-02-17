import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-bg border-t border-primary/20 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-8">

          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-headline text-2xl font-bold">
              Arisha Takoyaki
            </h3>
            <p className="text-paragraph text-sm mt-2">
              Takoyaki hangat, saus lumer, bikin nagih 🍡
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-6 text-2xl">

            <a
              href="https://wa.me/628XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-500 hover:scale-110 hover:drop-shadow-lg transition"
            >
              <FaWhatsapp />
            </a>

            <a
              href="https://instagram.com/username_kamu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-500 hover:scale-110 hover:drop-shadow-lg transition"
            >
              <FaInstagram />
            </a>

            <a
              href="https://tiktok.com/@username_kamu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:scale-110 hover:drop-shadow-lg transition"
            >
              <FaTiktok />
            </a>

          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary/20 my-8"></div>

        {/* Bottom */}
        <div className="text-center text-xs text-paragraph">
          © {new Date().getFullYear()} Arisha Takoyaki. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

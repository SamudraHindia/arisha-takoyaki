import { motion } from "framer-motion";
import backImage from "../assets/img/back.jpg";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-bg">

      {/* BACKGROUND IMAGE (cinematic slow zoom) */}
      <motion.img
        src={backImage}
        alt="Arisha Takoyaki"
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 6, ease: "easeOut" }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]" />

      {/* SOFT GLOW (premium touch) */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/10 blur-[120px] rounded-full" />

      {/* CONTENT */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">

        {/* Small Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-white tracking-[0.35em] text-xs md:text-sm mb-4 uppercase"
        >
          Japanese Street Food
        </motion.p>

        {/* Japanese Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-primary tracking-[0.4em] text-sm md:text-base mb-2"
        >
          アリシャ たこ焼き
        </motion.p>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.9 }}
          className="text-white text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-wide"
        >
          <span className="text-primary">Arisha</span> Takoyaki
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-4 text-white/90 text-sm md:text-lg italic max-w-xl"
        >
          “Takoyaki hangat, saus lumer, bikin nagih.”
        </motion.p>

      </div>
    </section>
  );
}

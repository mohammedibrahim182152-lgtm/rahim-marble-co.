"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
          alt="Polished premium marble slab with natural veining"
          fill
          priority
          className="object-cover opacity-45"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
      </div>

      <div className="container-max relative flex min-h-[88vh] flex-col justify-end px-6 pb-20 pt-40 sm:px-10 lg:px-16 lg:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow text-brass-400"
        >
          Marble &middot; Stone &middot; Handicraft &middot; Delhi, India
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-5 max-w-3xl font-display text-5xl font-semibold leading-[1.05] text-marble-50 sm:text-6xl lg:text-7xl"
        >
          Premium Marble.
          <br />
          Timeless Elegance.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-marble-100/80 sm:text-lg"
        >
          From the quarries of Rajasthan to showrooms across India, Rahim Marble Company sources,
          manufactures and supplies premium marble, granite, onyx and hand-carved stone for homes,
          builders and architects who won&apos;t compromise on quality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link href="/products" className="btn-primary bg-brass-500 hover:bg-brass-600">
            Explore Marble <ArrowRight size={16} />
          </Link>
          <Link href="/quotation" className="btn-ghost-light">
            Request a Quote
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

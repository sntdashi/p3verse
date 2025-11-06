"use client"

import { motion } from "framer-motion"

export default function About() {
  return (
    <section id="tentang" className="px-4 py-20 bg-dark-secondary">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-accent mb-8 text-center">Tentang Kami</h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-8 items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="space-y-4">
            <p className="text-lg text-gray-300 leading-relaxed">
              Kami adalah mahasiswa <span className="text-accent font-semibold">Teknik Informatika 2025</span> yang
              tergabung dalam kelas spesial <span className="text-accent font-semibold">KIP P3</span>.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Dengan semangat <span className="text-accent font-semibold">Aksi, Reaksi, dan Inovasi</span>, kami
              berkomitmen untuk menciptakan dampak positif melalui teknologi dan kolaborasi.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Kelas kami dikenal dengan sifat yang aktif, reaktif, kreatif, dan kolaboratif dalam setiap aspek kehidupan
              akademik dan organisasi.
            </p>
          </div>

          <div className="bg-gradient-to-br from-accent/20 to-accent-light/10 rounded-lg p-8 border border-accent/30">
            <div className="space-y-4">
              <div>
                <h3 className="text-accent font-semibold text-lg mb-2">Nilai Utama</h3>
                <p className="text-gray-300">Aksi nyata, reaksi cepat, inovasi berkelanjutan</p>
              </div>
              <div>
                <h3 className="text-accent font-semibold text-lg mb-2">Visi</h3>
                <p className="text-gray-300">Menjadi kelas yang dikenal akan kontribusi dan inovasi di kampus</p>
              </div>
              <div>
                <h3 className="text-accent font-semibold text-lg mb-2">Misi</h3>
                <p className="text-gray-300">Menciptakan ekosistem pembelajaran yang kolaboratif dan inovatif</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

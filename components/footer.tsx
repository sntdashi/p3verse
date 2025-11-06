"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="px-4 py-12 bg-dark-primary border-t border-accent/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="text-2xl font-bold text-accent mb-2">TI 2025 KIP P3</h3>
            <p className="text-gray-400">Aksi, Reaksi, dan Inovasi</p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold text-accent mb-4">Navigasi</h4>
            <div className="space-y-2">
              <Link href="#tentang" className="text-gray-400 hover:text-accent transition-colors">
                Tentang Kami
              </Link>
              <br />
              <Link href="#dokumentasi" className="text-gray-400 hover:text-accent transition-colors">
                Dokumentasi
              </Link>
            </div>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold text-accent mb-4">Ikuti Kami</h4>
            <Link
              href="https://instagram.com"
              target="_blank"
              className="text-gray-400 hover:text-accent transition-colors inline-block"
            >
              Instagram →
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-accent/20 pt-8 text-center text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p>
            Dibuat dengan 💻 oleh TI 2025 KIP P3 | Maintained by{" "}
            <span className="text-accent font-semibold">P3 Maintenance Team</span>
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useMemo } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const members = [
  { id: 1, name: "Ahmad Rizki", role: "Full Stack Developer" },
  { id: 2, name: "Siti Nurhayati", role: "UI/UX Designer" },
  { id: 3, name: "Budi Santoso", role: "Data Scientist" },
  { id: 4, name: "Eka Putri", role: "Mobile Developer" },
  { id: 5, name: "Rendra Wijaya", role: "DevOps Engineer" },
  { id: 6, name: "Lisa Handono", role: "Security Researcher" },
  { id: 7, name: "Yusuf Rahman", role: "Database Specialist" },
  { id: 8, name: "Diana Kusuma", role: "App Developer" },
  { id: 9, name: "Hendra Wijaya", role: "Network Engineer" },
  { id: 10, name: "Citra Dewi", role: "UI Designer" },
  { id: 11, name: "Farah Amelia", role: "Cloud Engineer" },
  { id: 12, name: "Gunawan Surya", role: "Security Specialist" },
  { id: 13, name: "Indah Suri", role: "Frontend Developer" },
  { id: 14, name: "Joko Widodo", role: "Backend Developer" },
  { id: 15, name: "Kartika Sari", role: "QA Engineer" },
  { id: 16, name: "Lina Marlina", role: "Product Manager" },
  { id: 17, name: "Mira Wijaya", role: "DevOps Engineer" },
  { id: 18, name: "Nanda Pratama", role: "ML Engineer" },
  { id: 19, name: "Opik Hermawan", role: "System Admin" },
  { id: 20, name: "Putri Handini", role: "Web Designer" },
  { id: 21, name: "Qori Amrullah", role: "IoT Developer" },
  { id: 22, name: "Rina Wijaya", role: "Data Analyst" },
  { id: 23, name: "Sandro Rizal", role: "Game Developer" },
  { id: 24, name: "Tania Meisya", role: "UX Researcher" },
  { id: 25, name: "Uka Sutrisno", role: "Infra Specialist" },
  { id: 26, name: "Vera Kusuma", role: "Tech Lead" },
  { id: 27, name: "Willy Pranoto", role: "Architecture Engineer" },
  { id: 28, name: "Xenia Lestari", role: "Security Auditor" },
  { id: 29, name: "Yuni Sanjaya", role: "Frontend Specialist" },
  { id: 30, name: "Zahra Nabila", role: "Backend Specialist" },
  { id: 31, name: "Aziz Rahman", role: "Full Stack Dev" },
  { id: 32, name: "Bella Kusuma", role: "DevOps Specialist" },
  { id: 33, name: "Chandra Wijaya", role: "ML Specialist" },
  { id: 34, name: "Doni Setiawan", role: "Cloud Specialist" },
]

export default function Members() {
  const [selectedMember, setSelectedMember] = useState<(typeof members)[0] | null>(null)
  const [currentPage, setCurrentPage] = useState(0)
  const [isMobile, setIsMobile] = useState(true)

  const itemsPerPage = isMobile ? 4 : 9
  const totalPages = Math.ceil(members.length / itemsPerPage)
  const currentItems = useMemo(
    () => members.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage),
    [currentPage, itemsPerPage],
  )

  const handlePrevious = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1))
  }

  return (
    <section id="anggota" className="px-4 py-20 bg-dark-bg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-accent mb-4 text-center">Anggota Kelas</h2>
          <p className="text-gray-400 text-center mb-12 text-lg">34 mahasiswa talenta TI 2025 KIP P3</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-8">
          <AnimatePresence mode="wait">
            {currentItems.map((member, index) => (
              <motion.button
                key={member.id}
                onClick={() => setSelectedMember(member)}
                className="group bg-gradient-to-br from-dark-secondary to-dark-primary rounded-lg p-4 border border-accent/30 hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 text-left"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                <h3 className="text-sm sm:text-base font-semibold text-accent group-hover:text-accent-light transition-colors line-clamp-2">
                  {member.name}
                </h3>
                <p className="text-xs sm:text-sm text-accent-light font-medium line-clamp-1 mt-1">{member.role}</p>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={handlePrevious}
              className="p-2 rounded-lg bg-accent/20 hover:bg-accent/40 transition-colors text-accent"
              aria-label="Previous page"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => setCurrentPage(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentPage ? "bg-accent w-6" : "bg-accent/40 hover:bg-accent/60"
                  }`}
                  aria-label={`Go to page ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-2 rounded-lg bg-accent/20 hover:bg-accent/40 transition-colors text-accent"
              aria-label="Next page"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedMember && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-40 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              className="bg-dark-primary rounded-lg p-6 sm:p-8 max-w-md w-full border border-accent/40"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-accent">{selectedMember.name}</h2>
                  <p className="text-accent-light font-medium mt-1">{selectedMember.role}</p>
                </div>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="p-2 hover:bg-accent/10 rounded-lg transition-colors text-accent"
                >
                  <X size={20} />
                </button>
              </div>
              <p className="text-gray-300 text-sm">
                Mahasiswa Teknik Informatika STMIK IKMI Cirebon, Angkatan 2025 - Kelas KIP P3
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

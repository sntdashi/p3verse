"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useMemo } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const events = [
  {
    id: 1,
    title: "Rapat Pengurus",
    date: "Februari 2025",
    thumbnail: "/meeting-room-professional-team-discussion.jpg",
    description: "Pertemuan rutin pengurus kelas untuk membahas program dan kegiatan mendatang.",
    photos: ["/meeting-room-professional-team-discussion.jpg", "/meeting-room-professional.jpg"],
  },
  {
    id: 2,
    title: "Event P3 Besar-Besaran",
    date: "Januari 2025",
    thumbnail: "/event-gathering-celebration-students.jpg",
    description: "Gathering besar kelas TI 2025 dengan seluruh anggota dan mentor program Kelas Inovasi P3.",
    photos: ["/event-gathering-celebration-students.jpg", "/event-gathering-celebration.jpg"],
  },
  {
    id: 3,
    title: "Kompetisi Coding",
    date: "Desember 2024",
    thumbnail: "/programming-competition-hackathon-coding.jpg",
    description: "Lomba programming internal untuk mengasah kemampuan coding dan teamwork antar anggota.",
    photos: ["/programming-competition-hackathon-coding.jpg", "/programming-competition-hackathon.jpg"],
  },
  {
    id: 4,
    title: "Workshop Tech Stack",
    date: "November 2024",
    thumbnail: "/workshop-training-technology-presentation.jpg",
    description: "Workshop mendalam tentang teknologi terkini dan best practices dalam development.",
    photos: ["/workshop-training-technology-presentation.jpg", "/workshop-training-technology.jpg"],
  },
  {
    id: 5,
    title: "Studi Bersama",
    date: "Oktober 2024",
    thumbnail: "/study-group-students-learning-together.jpg",
    description: "Sesi belajar kelompok untuk persiapan ujian dan pendalaman materi perkuliahan.",
    photos: ["/study-group-students-learning-together.jpg"],
  },
  {
    id: 6,
    title: "Gathering Rutin",
    date: "September 2024",
    thumbnail: "/gathering-routine-monthly-meeting-event.jpg",
    description: "Acara gathering rutin bulanan untuk mempererat silaturahmi dan team building.",
    photos: ["/gathering-routine-monthly-meeting-event.jpg"],
  },
]

export default function Documentation() {
  const [selectedEvent, setSelectedEvent] = useState<(typeof events)[0] | null>(null)
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
  const [currentPage, setCurrentPage] = useState(0)

  const itemsPerPage = typeof window !== "undefined" && window.innerWidth < 1024 ? 4 : 9
  const totalPages = Math.ceil(events.length / itemsPerPage)
  const currentItems = useMemo(
    () => events.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage),
    [currentPage, itemsPerPage],
  )

  const goToPreviousPhoto = () => {
    if (!selectedEvent) return
    setCurrentPhotoIndex((prev) => (prev === 0 ? selectedEvent.photos.length - 1 : prev - 1))
  }

  const goToNextPhoto = () => {
    if (!selectedEvent) return
    setCurrentPhotoIndex((prev) => (prev === selectedEvent.photos.length - 1 ? 0 : prev + 1))
  }

  const handlePreviousPage = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1))
  }

  const handleNextPage = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1))
  }

  return (
    <section id="dokumentasi" className="px-4 py-20 bg-dark-secondary">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-accent mb-4 text-center">Dokumentasi</h2>
          <p className="text-gray-400 text-center mb-12 text-lg">Galeri momen dan kegiatan kelas kami</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-8">
          <AnimatePresence mode="wait">
            {currentItems.map((event, idx) => (
              <motion.button
                key={event.id}
                onClick={() => {
                  setSelectedEvent(event)
                  setCurrentPhotoIndex(0)
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="group text-left cursor-pointer"
              >
                <div className="relative rounded-lg overflow-hidden border border-accent/30 hover:border-accent transition-colors duration-300 h-32 sm:h-40">
                  <img
                    src={event.thumbnail || "/placeholder.svg"}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2 sm:p-3">
                    <div className="line-clamp-2">
                      <h3 className="text-xs sm:text-sm font-semibold text-accent">{event.title}</h3>
                    </div>
                  </div>
                </div>
                <div className="mt-2">
                  <h3 className="font-semibold text-white group-hover:text-accent transition-colors text-xs sm:text-sm line-clamp-2">
                    {event.title}
                  </h3>
                  <p className="text-xs text-gray-400">{event.date}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={handlePreviousPage}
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
              onClick={handleNextPage}
              className="p-2 rounded-lg bg-accent/20 hover:bg-accent/40 transition-colors text-accent"
              aria-label="Next page"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-40 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              className="bg-dark-primary rounded-lg overflow-hidden max-w-2xl w-full max-h-[90vh] flex flex-col border border-accent/40"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="p-4 sm:p-6 border-b border-accent/20 flex justify-between items-start">
                <div>
                  <h2 className="text-lg sm:text-2xl font-bold text-accent">{selectedEvent.title}</h2>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1">{selectedEvent.date}</p>
                </div>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="p-2 hover:bg-accent/10 rounded-lg transition-colors text-accent flex-shrink-0"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Content scrollable area */}
              <div className="flex-1 overflow-y-auto">
                {/* Photo viewer */}
                <div className="relative bg-black/40 aspect-video w-full">
                  <motion.img
                    key={currentPhotoIndex}
                    src={selectedEvent.photos[currentPhotoIndex]}
                    alt={`Foto ${currentPhotoIndex + 1}`}
                    className="w-full h-full object-contain"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Navigation buttons */}
                  {selectedEvent.photos.length > 1 && (
                    <>
                      <button
                        onClick={goToPreviousPhoto}
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-accent/20 hover:bg-accent/40 transition-colors text-accent z-10"
                        aria-label="Previous photo"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        onClick={goToNextPhoto}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-accent/20 hover:bg-accent/40 transition-colors text-accent z-10"
                        aria-label="Next photo"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}
                </div>

                {/* Description */}
                <div className="p-4 sm:p-6 border-t border-accent/20">
                  <p className="text-sm text-gray-300 leading-relaxed">{selectedEvent.description}</p>
                </div>
              </div>

              {/* Footer with photo counter */}
              {selectedEvent.photos.length > 1 && (
                <div className="p-4 border-t border-accent/20 text-center text-xs sm:text-sm text-gray-400 bg-dark-secondary/50">
                  Foto {currentPhotoIndex + 1} dari {selectedEvent.photos.length}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

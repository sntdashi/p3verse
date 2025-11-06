"use client"

import { motion } from "framer-motion"

const leaders = {
  ketua: [{ id: 1, name: "Ahmad Rizki", position: "Ketua Kelas" }],
  bendahara: [
    { id: 2, name: "Siti Nurhayati", position: "Bendahara 1" },
    { id: 3, name: "Rendra Wijaya", position: "Bendahara 2" },
  ],
  sekretaris: [{ id: 4, name: "Budi Santoso", position: "Sekretaris" }],
  pjMatkul: [
    { id: 5, name: "Eka Putri", position: "PJ Pemrog Dasar" },
    { id: 6, name: "Lisa Handono", position: "PJ Web Dev" },
    { id: 7, name: "Yusuf Rahman", position: "PJ Database" },
    { id: 8, name: "Diana Kusuma", position: "PJ Mobile Dev" },
    { id: 9, name: "Hendra Wijaya", position: "PJ Networking" },
    { id: 10, name: "Citra Dewi", position: "PJ UI/UX Design" },
    { id: 11, name: "Farah Amelia", position: "PJ DevOps" },
    { id: 12, name: "Gunawan Surya", position: "PJ Security" },
  ],
}

const LeaderCard = ({ leader, index }: { leader: (typeof leaders.ketua)[0]; index: number }) => (
  <motion.div
    className="bg-gradient-to-br from-accent/20 to-accent/5 rounded-lg p-6 border border-accent/40 hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
  >
    <h4 className="text-xl font-bold text-accent mb-2">{leader.name}</h4>
    <p className="text-accent-light font-medium">{leader.position}</p>
  </motion.div>
)

export default function Leadership() {
  return (
    <section id="pengurus" className="px-4 py-20 bg-dark-bg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-accent mb-4 text-center">Pengurus Kelas</h2>
          <p className="text-gray-400 text-center mb-12 text-lg">
            Tim yang memimpin dan menggerakkan semangat kelas TI 2025 KIP P3
          </p>
        </motion.div>

        {/* Ketua Section */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xl font-semibold text-accent mb-6 text-center"
          >
            Ketua Kelas
          </motion.h3>
          <div className="flex justify-center">
            <div className="w-full max-w-xs">
              {leaders.ketua.map((leader, index) => (
                <LeaderCard key={leader.id} leader={leader} index={index} />
              ))}
            </div>
          </div>
        </div>

        {/* Bendahara Section */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xl font-semibold text-accent mb-6 text-center"
          >
            Bendahara
          </motion.h3>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto">
            {leaders.bendahara.map((leader, index) => (
              <LeaderCard key={leader.id} leader={leader} index={index} />
            ))}
          </div>
        </div>

        {/* Sekretaris Section */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xl font-semibold text-accent mb-6 text-center"
          >
            Sekretaris
          </motion.h3>
          <div className="flex justify-center">
            <div className="w-full max-w-xs">
              {leaders.sekretaris.map((leader, index) => (
                <LeaderCard key={leader.id} leader={leader} index={index} />
              ))}
            </div>
          </div>
        </div>

        {/* PJ Matkul Section */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xl font-semibold text-accent mb-6 text-center"
          >
            Penanggung Jawab Matakuliah
          </motion.h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {leaders.pjMatkul.map((leader, index) => (
              <LeaderCard key={leader.id} leader={leader} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

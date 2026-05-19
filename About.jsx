import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Brain, Code, Lightbulb, BookOpen } from 'lucide-react'
import ParticlesBackground from './ParticlesBackground' 

// Array of roles for the rotating text
const roles = ["Software Engineering Student", "Fullstack Developer", "AI Enthusiast", "Content Creator"]

// Array of cards with icons
const statCards = [
    { number: '4th', label: 'Year Student', icon: <BookOpen size={24} className="text-fuchsia-400" /> },
    { number: 'Fullstack', label: 'In Training', icon: <Code size={24} className="text-cyan-400" /> },
    { number: 'Creative', label: 'Content Creator', icon: <Lightbulb size={24} className="text-amber-400" /> },
    { number: 'AI', label: 'Driven Projects', icon: <Brain size={24} className="text-indigo-400" /> },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 bg-gray-950 text-gray-200">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative bg-zinc-900 border border-zinc-800 rounded-3xl p-12 shadow-2xl overflow-hidden"
        >
          {/* Subtle glowing orb effect in the background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-[100px] z-0"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px] z-0"></div>

          {/* Header section */}
          <div className="relative z-10 text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 to-cyan-400">
                About
              </span>
            </h2>
            <p className="text-xl text-gray-400 font-light">
              <RotatingRoles />
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-fuchsia-400 to-cyan-400 mx-auto mt-6 rounded-full"></div>
          </div>

          {/* Main content grid */}
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            {/* Text content column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-6 font-light">
                Hi, I’m <strong>Semira Bahru</strong>—a 4th-year Software Engineering student driven by a passion for building robust fullstack projects and mastering industry-standard workflows.
              </p>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-6 font-light">
                Beyond coding, I'm a <span className="text-fuchsia-300">YouTube Content Creator</span>, sharing educational content, and a creative who experiments with AI-driven illustrations for children’s books. I am actively seeking an internship to apply my skills and contribute to innovative projects.
              </p>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                My core strengths include a strong sense of curiosity, the ability to quickly learn new technologies, a solid grasp of modern Git workflows, and a proven track record of bringing practical projects to life.
              </p>
            </motion.div>

            {/* Cards section with a more integrated design */}
            <motion.div
              className="grid grid-cols-2 gap-6"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.7 }}
            >
              {statCards.map((card, index) => (
                <Card key={index} number={card.number} label={card.label} icon={card.icon} />
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* small components */
function Card({ number, label, icon }) {
    return (
        <div className="p-6 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-lg transition-all duration-300 hover:scale-105 hover:border-fuchsia-500">
            <div className="mb-2">{icon}</div>
            <div className="text-xl font-bold text-white mb-1">{number}</div>
            <div className="text-sm text-gray-400">{label}</div>
        </div>
    )
}

function RotatingRoles() {
    const [idx, setIdx] = React.useState(0)
    React.useEffect(() => {
        const t = setInterval(() => setIdx(i => (i + 1) % roles.length), 2500)
        return () => clearInterval(t)
    }, [])

    return (
        <div className="relative overflow-hidden h-8">
            <motion.div
                key={idx}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute inset-0 flex items-center justify-center font-semibold"
            >
                {roles[idx]}
            </motion.div>
        </div>
    )
}
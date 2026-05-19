import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, Github, Youtube } from 'lucide-react'

// Main technical projects
const mainProjects = [
  { 
    id: 1, 
    title: 'Portfolio Site', 
    desc: 'A personal portfolio built with React, Tailwind CSS, and Framer Motion to showcase my skills and projects.', 
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200', 
    tech: ['React', 'Tailwind', 'Framer Motion'], 
    live: '#home', 
    code: 'https://github.com/brave12-3' 
  },
  { 
    id: 2, 
    title: 'E-commerce Site', 
    desc: 'A full-stack e-commerce platform with user authentication, product management, and a secure payment gateway.', 
    img: 'reactportfolio\src\assets\next.png', 
    tech: ['Node.js', 'Express', 'MongoDB', 'React'], 
    live: '#', 
    code: 'https://github.com/brave12-3/ecommerce' 
  },
  { 
    id: 3, 
    title: 'Real-time Chat App', 
    desc: 'A real-time chat application built using WebSockets for instant message delivery and a modern UI.', 
    img: 'reactportfolio\src\assets\image.png',
    tech: ['React', 'Node.js', 'WebSockets', 'Socket.io'], 
    live: '#', 
    code: 'https://github.com/brave12-3/chat-app'
  },
  { 
    id: 4, 
    title: 'Age Calculator', 
    desc: 'A simple age calculator built with vanilla JavaScript to demonstrate fundamental logic and DOM manipulation.', 
    img: '\reactportfolio\src\assets\cof.png', 
    tech: ['HTML', 'CSS', 'JavaScript'], 
    live: '#',
    code: 'https://github.com/brave12-3/age-calculator'
  }
];

// Additional creative/personal projects
const additionalProjects = [
  { 
    id: 5, 
    title: 'YouTube Channel', 
    desc: 'Tech learning videos to explain concepts.', 
    live: 'https://youtube.com', 
    youtube: true 
  },
  { 
    id: 6, 
    title: 'AI Children’s Book', 
    desc: 'Experimenting with AI illustrations and publishing.', 
    live: '#'
  }
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
};

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="py-24 bg-gray-900 text-gray-200">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tight text-white">
            Projects
          </h2>
          <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto">
            A selection of my personal work, from coding to creative endeavors.
          </p>
          <div className="w-24 h-1 bg-gray-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* --- Primary Projects Section --- */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-12"
        >
          {mainProjects.map((p) => (
            <motion.div
              key={p.id}
              variants={cardVariants}
              className="group relative h-96 rounded-2xl overflow-hidden shadow-xl
                transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent p-6 flex flex-col justify-end
                  transition-all duration-500 opacity-0 group-hover:opacity-100"
              >
                <div className="bg-gray-800/80 backdrop-blur-md p-4 rounded-xl border border-gray-700">
                  <h3 className="text-2xl font-bold text-white mb-1">{p.title}</h3>
                  <p className="text-sm text-gray-400 mb-4 line-clamp-2">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1 rounded-full border border-gray-600 text-gray-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
                      >
                        <ExternalLink size={16} /> Live
                      </a>
                    )}
                    {p.code && (
                      <a
                        href={p.code}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
                      >
                        <Github size={16} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* --- Additional Projects Section --- */}
        <div className="mt-24 text-center">
          <h3 className="text-3xl font-black text-white mb-8">Creative Endeavors</h3>
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {additionalProjects.map((p) => (
            <motion.div
              key={p.id}
              variants={cardVariants}
              className="group relative p-6 bg-gray-800/50 rounded-2xl border border-gray-700
                transform transition-transform duration-300 hover:bg-gray-800"
            >
              <h4 className="text-xl font-bold text-white mb-1">{p.title}</h4>
              <p className="text-sm text-gray-400 mb-4">{p.desc}</p>
              <div className="flex gap-3">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {p.youtube ? <Youtube size={16} /> : <ExternalLink size={16} />} 
                    View Project
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
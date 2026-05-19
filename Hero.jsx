import React, { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import ParticlesBackground from './ParticlesBackground' 

const phrases = [
  "Software Engineering Student",
  "Aspiring Fullstack Developer",
  "Content Creator",
  "AI Enthusiast"
]

// Custom Hook for Typewriter Effect (Unchanged, it's already functional)
function useTypewriter(list, speed = 70, pause = 1400){
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [forward, setForward] = useState(true)

  useEffect(() => {
    let mounted = true
    let timeout
    const current = list[i]

    if (forward) {
      if (text.length < current.length) {
        timeout = setTimeout(() => mounted && setText(current.slice(0, text.length + 1)), speed)
      } else {
        timeout = setTimeout(() => mounted && setForward(false), pause)
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => mounted && setText(current.slice(0, text.length - 1)), speed / 2)
      } else {
        timeout = setTimeout(() => mounted && (setI((i + 1) % list.length), setForward(true)), 200)
      }
    }
    return () => { mounted = false; clearTimeout(timeout) }
  }, [text, forward, i, list, speed, pause])
  
  return text
}

export default function Hero(){
  const typed = useTypewriter(phrases)

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden py-24 bg-gray-950"> 
      
      {/* --- 3D Particles Canvas (Absolute to fill screen) --- */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <ambientLight intensity={0.6} />
          <ParticlesBackground /> 
        </Canvas>
      </div>

      {/* --- Abstract Background Shapes (Unchanged) --- */}
      <div className="absolute w-40 h-40 bg-indigo-500 rounded-full blur-3xl opacity-30 -top-10 -left-10 z-10"></div>
      <div className="absolute w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-20 bottom-0 right-0 z-10"></div>
      
      {/* --- Main Content Container --- */}
      <div className="relative z-20 w-full max-w-5xl mx-auto px-6 flex flex-col items-center justify-center">

        {/* --- REVISED TEXT BLOCK (Spacing Fixed) --- */}
        <motion.div 
          initial={{ opacity:0, y:30 }} 
          animate={{ opacity:1, y:0 }} 
          transition={{ duration:0.8 }} 
          className="text-center p-4 md:p-6 mb-12 w-full max-w-3xl"
        >
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-tight mb-4 text-shadow-lg">
            <span className="mr-3 text-gray-300">Hi, I'm</span>
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">Semira Bahru</span>
          </h1>
          
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-pink-500 mx-auto rounded-full mb-6"></div>

          {/* ADDED mt-4 to create vertical space after the divider line */}
          <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-gray-100 min-h-[2rem] mt-4">
            <span>{typed}</span> 
            {/* Added a margin-left to prevent the cursor from hugging the text */}
            <span className="inline-block w-1 h-7 bg-blue-400 ml-3 align-middle animate-blink rounded-sm" /> 
          </h3>

          {/* ADDED mt-3 to create space below the typewriter text */}
          <p className="mt-3 text-lg text-gray-400 max-w-lg mx-auto">
            Fullstack passion with a focus on clean code and robust architecture.
          </p>
        </motion.div>

        {/* --- Profile Picture (Placeholder text removed) --- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden shadow-2xl z-20 animate-glow-premium-blue border-4 border-gray-700/50"
        >
          <img
            // You will replace this with your actual image path
            src="https://placehold.co/400x400/3e4559/fff?text=S.B" 
            alt="Professional headshot of Semira"
            className="absolute inset-0 w-full h-full object-cover filter saturate-125"
          />
          {/* Subtle Orb Effects */}
          <div className="absolute w-16 h-16 bg-blue-500 rounded-full blur-xl opacity-40 -top-4 -left-4 animate-pulse"></div>
          <div className="absolute w-12 h-12 bg-pink-500 rounded-full blur-xl opacity-40 -bottom-4 -right-4 animate-pulse delay-500"></div>
        </motion.div>

      </div>
      
      {/* --- CSS Keyframes (Unchanged) --- */}
      <style global jsx>{`
        @keyframes glow-premium-blue {
          0%, 100% {
            box-shadow: 0 0 10px rgba(76, 175, 255, 0.4), 0 0 20px rgba(100, 149, 237, 0.2);
          }
          50% {
            box-shadow: 0 0 20px rgba(76, 175, 255, 0.8), 0 0 40px rgba(100, 149, 237, 0.4);
          }
        }
        .animate-glow-premium-blue {
          animation: glow-premium-blue 3s ease-in-out infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 0.7s step-end infinite;
        }
        .text-shadow-lg {
            text-shadow: 0 0 5px rgba(0, 0, 0, 0.8), 0 0 10px rgba(0, 0, 0, 0.4);
        }
      `}</style>
    </section>
  )
}











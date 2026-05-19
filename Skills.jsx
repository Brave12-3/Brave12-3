import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaJs, FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt } from 'react-icons/fa';
import { SiTypescript, SiMongodb, SiPostgresql, SiTailwindcss, SiExpress } from 'react-icons/si';

// --- Skill Data (Cleaned and consolidated) ---
const skills = [
  { name: 'JavaScript', icon: <FaJs className="text-yellow-400" />, category: 'Frontend' },
  { name: 'React', icon: <FaReact className="text-cyan-400" />, category: 'Frontend' },
  { name: 'TypeScript', icon: <SiTypescript className="text-blue-500" />, category: 'Frontend' },
  { name: 'HTML5', icon: <FaHtml5 className="text-orange-500" />, category: 'Frontend' },
  { name: 'CSS3', icon: <FaCss3Alt className="text-blue-400" />, category: 'Frontend' },
  { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-500" />, category: 'Frontend' },
  
  { name: 'Node.js', icon: <FaNodeJs className="text-green-500" />, category: 'Backend' },
  { name: 'Express', icon: <SiExpress className="text-gray-400" />, category: 'Backend' },
  { name: 'MongoDB', icon: <SiMongodb className="text-green-600" />, category: 'Backend' },
  { name: 'PostgreSQL', icon: <SiPostgresql className="text-blue-600" />, category: 'Backend' },

  { name: 'Git', icon: <FaGitAlt className="text-orange-600" />, category: 'Tools' },
];

const categories = [...new Set(skills.map(s => s.category))];

// --- Framer Motion Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, when: "beforeChildren" } },
};

const itemVariants = {
  hidden: { x: -30, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

// Sub-component for individual skill item (Increased padding and size)
const SkillItem = ({ skill }) => (
  <motion.div
    className="flex items-center space-x-4 p-2 text-base font-light rounded-lg transition-colors duration-200 hover:text-cyan-400"
    whileHover={{ scale: 1.02 }} 
  >
    <div className="text-2xl min-w-[28px]">
      {skill.icon}
    </div>
    <div className="text-gray-300 whitespace-nowrap">
      {skill.name}
    </div>
  </motion.div>
);

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px 0px' }); 

  return (
    <section id="skills" className="py-24 bg-gray-950 text-gray-200">
      {/* Increased max-width and padding for better desktop spacing */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
        >
          {/* --- Title --- */}
          <motion.h2 
            className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight text-center text-white" 
            variants={itemVariants}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
              Technical Expertise
            </span>
          </motion.h2>
          <motion.div className="w-16 h-1 bg-cyan-400 mx-auto mb-16 rounded-full" variants={itemVariants} />

          {/* --- Skill Matrix Layout --- */}
          <div className="space-y-12 max-w-5xl mx-auto">
            {categories.map(category => {
              const categorySkills = skills.filter(s => s.category === category);
              
              return (
                <motion.div
                  key={category}
                  // Increased vertical padding and rounded corners
                  className="bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800 shadow-xl"
                  variants={itemVariants}
                >
                  {/* Category Header: Stands out with proper spacing */}
                  <h3 className="text-3xl font-bold mb-6 text-white pb-3 relative tracking-wider">
                    {category}
                    {/* Visual accent line */}
                    <span className="absolute bottom-0 left-0 w-12 h-1 bg-cyan-400 rounded-full"></span>
                  </h3>
                  
                  {/* FIXED: Uses a flexible column approach with larger gaps for better spacing */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-12 gap-y-2">
                    {categorySkills.map(skill => (
                      <SkillItem key={skill.name} skill={skill} />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
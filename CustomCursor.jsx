import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor(){
  const [pos, setPos] = useState({x:-100,y:-100})
  const [hover, setHover] = useState(false)

  useEffect(() => {
    const move = e => setPos({x:e.clientX, y:e.clientY})
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  },[])

  useEffect(() => {
    const els = document.querySelectorAll('.cursor-hover')
    const enter = () => setHover(true)
    const leave = () => setHover(false)
    els.forEach(el => { el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave) })
    return () => els.forEach(el => { el.removeEventListener('mouseenter', enter); el.removeEventListener('mouseleave', leave) })
  },[])

  return (
    <motion.div className="cursor" animate={{
      x: pos.x,
      y: pos.y,
      width: hover ? 40 : 18,
      height: hover ? 40 : 18,
      backgroundColor: hover ? 'rgba(255,255,255,0.95)' : '#3b82f6'
    }} transition={{ type:'spring', stiffness:700, damping:40 }} />
  )
}

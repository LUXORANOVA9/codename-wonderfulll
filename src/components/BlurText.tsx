'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, Variants } from 'framer-motion'

interface BlurTextProps {
  text: string
  className?: string
  delay?: number // milliseconds stagger between words
}

export default function BlurText({ text, className = '', delay = 100 }: BlurTextProps) {
  const words = text.split(' ')
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Base variant to be applied per word
  const variants: Variants = {
    hidden: { filter: 'blur(10px)', opacity: 0, y: 50 },
    visible: (i: number) => ({
      // animate through three keyframes for filter, opacity and y
      filter: ['blur(10px)', 'blur(5px)', 'blur(0px)'],
      opacity: [0, 0.5, 1],
      y: [50, -5, 0],
      transition: {
        duration: 0.35,
        ease: 'easeOut',
        delay: (i * delay) / 1000,
      },
    }),
  }

  return (
    <div ref={ref} className={`leading-[0.8] ${className}`} aria-hidden={false}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="inline-block mr-2"
          custom={i}
          initial="hidden"
          animate={visible ? 'visible' : 'hidden'}
          variants={variants}
        >
          {word}
        </motion.span>
      ))}
    </div>
  )
}

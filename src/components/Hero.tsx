'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Play } from 'lucide-react'
import BlurText from './BlurText'
import { useState, useRef, useEffect } from 'react'

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        setIsPlaying(false)
      })
    }
  }, [])

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const partners = ['Aeon', 'Vela', 'Apex', 'Orbit', 'Zeno']

  return (
    <section 
      className="relative min-h-screen flex flex-col" 
      id="home" 
      aria-label="Hero"
    >
      {/* Background video (decorative) */}
      <video
        ref={videoRef}
        className="absolute inset-0 object-cover w-full h-full z-0"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/gallery-1.jpg"
        aria-hidden="true"
      >
        <source
          src="/hero-video.mp4"
          type="video/mp4"
        />
      </video>

      {/* subtle overlay */}
      <div className="absolute inset-0 bg-black/5 z-0 pointer-events-none" />

      {/* All interactive content above the video */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 pt-24">
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="liquid-glass rounded-full px-1 py-1 flex items-center mb-4 max-w-[850px]"
        >
          <span className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold font-body">
            New
          </span>
          <span className="text-sm text-[rgba(255,255,255,0.9)] pr-3 pl-3 font-body">
            Maiden Crewed Voyage to Mars Arrives 2026
          </span>
        </motion.div>

        {/* Heading */}
        <BlurText
          text="Venture Past Our Sky Across the Universe"
          delay={100}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-heading italic text-[hsl(var(--foreground)/1)] max-w-4xl justify-center tracking-tight"
        />

        {/* Subheading */}
        <motion.p
          className="mt-4 text-sm md:text-base text-[hsl(var(--foreground)/0.95)] max-w-2xl font-body font-light leading-relaxed px-4"
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
        >
          Discover the universe in ways once unimaginable. Our pioneering vessels and breakthrough 
          engineering bring deep-space exploration within reach—secure and extraordinary.
        </motion.p>

        {/* CTA */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-8"
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1, ease: 'easeOut' }}
        >
          <button
            className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium flex items-center gap-2 font-body focus-ring hover:scale-105 transition-transform"
            onClick={() => {
              window.location.hash = '#plan'
            }}
          >
            Start Your Voyage <ArrowUpRight className="h-5 w-5" />
          </button>

          <button
            onClick={togglePlay}
            className="inline-flex items-center gap-2 text-sm font-body text-[hsl(var(--foreground)/0.95)] focus-ring hover:scale-105 transition-transform"
          >
            <Play className="h-4 w-4" /> {isPlaying ? 'Pause' : 'Play'} Video
          </button>
        </motion.div>
      </div>

      {/* Partners / bottom bar */}
      <div className="relative z-10 flex flex-col items-center gap-4 pb-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body"
        >
          Collaborating with top aerospace pioneers globally
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7 }}
          className="flex gap-8 sm:gap-12 md:gap-16 items-center justify-center flex-wrap px-4"
        >
          {partners.map((p, i) => (
            <motion.span 
              key={p} 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 + i * 0.1 }}
              className="text-xl sm:text-2xl md:text-3xl font-heading italic text-[hsl(var(--foreground)/1)] tracking-tight"
            >
              {p}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Video Controls - Bottom Right */}
      <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleMute}
          className="liquid-glass rounded-full p-2.5 text-white/80 hover:text-white transition-colors"
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        >
          {isMuted ? (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            </svg>
          )}
        </motion.button>
      </div>
    </section>
  )
}

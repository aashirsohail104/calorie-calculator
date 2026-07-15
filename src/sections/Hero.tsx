import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Sparkles, Shield, Star } from 'lucide-react'
import Button from '../components/Button'
import ScrollReveal from '../components/ScrollReveal'

export default function Hero() {
  const [videoLoaded, setVideoLoaded] = useState(false)

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 mesh-gradient" />

      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(ellipse at 20% 50%, rgba(99,102,241,0.12) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(168,85,247,0.08) 0%, transparent 50%)',
            'radial-gradient(ellipse at 80% 50%, rgba(99,102,241,0.12) 0%, transparent 50%), radial-gradient(ellipse at 20% 80%, rgba(168,85,247,0.08) 0%, transparent 50%)',
            'radial-gradient(ellipse at 50% 20%, rgba(99,102,241,0.12) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(168,85,247,0.08) 0%, transparent 50%)',
            'radial-gradient(ellipse at 20% 50%, rgba(99,102,241,0.12) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(168,85,247,0.08) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="absolute inset-0">
        <div className="relative w-full h-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-dark/90 via-dark/60 to-dark/95 z-10" />
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedData={() => setVideoLoaded(true)}
            onError={() => setVideoLoaded(true)}
            className={`w-full h-full object-cover transition-opacity duration-1000 ${videoLoaded ? 'opacity-40' : 'opacity-0'}`}
            poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%230f172a' width='100' height='100'/%3E%3C/svg%3E"
          >
            <source src="https://videos.pexels.com/video-files/854157/854157-hd_1920_1080_30fps.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      <motion.div
        className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/10 blur-[128px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-40 right-10 w-96 h-96 rounded-full bg-accent/10 blur-[128px]"
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      <motion.div
        className="absolute top-32 right-8 z-20 hidden lg:block"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <motion.div
          className="glass rounded-xl px-4 py-3 flex items-center gap-3"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Star className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">4.9/5 Rating</p>
            <p className="text-xs text-gray-400">from 10,000+ users</p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-32 left-8 z-20 hidden lg:block"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <motion.div
          className="glass rounded-xl px-4 py-3 flex items-center gap-3"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Science-Based</p>
            <p className="text-xs text-gray-400">NIH Research Approved</p>
          </div>
        </motion.div>
      </motion.div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          <ScrollReveal delay={0.1}>
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary-light mb-8"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <span className="w-2 h-2 rounded-full bg-primary-light animate-pulse" />
              Science-Based Nutrition Calculator
              <Sparkles className="w-3.5 h-3.5 ml-1 opacity-70" />
            </motion.div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] text-white">
              Calculate Your{' '}
              <span className="gradient-text">Daily Calories</span>
              <br />
              Like a Pro
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p className="mt-6 text-lg sm:text-xl text-gray-400 max-w-2xl leading-relaxed">
              Get accurate daily calorie requirements, personalized macronutrient breakdowns,
              BMI analysis, and hydration recommendations based on your unique profile.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
                onClick={() => document.querySelector('#calculator')?.scrollIntoView({ behavior: 'smooth' })}
                className="shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/50"
              >
                Calculate Now
              </Button>
              <Button
                variant="secondary"
                size="lg"
                icon={<Play className="w-5 h-5" />}
                onClick={() => document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' })}
                className="backdrop-blur-sm"
              >
                Learn More
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.5}>
            <motion.div className="mt-16 flex items-center gap-8 text-sm text-gray-500">
              <motion.div
                className="flex -space-x-2"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } },
                }}
              >
                {['SJ', 'MC', 'ER', 'DK'].map((initials, i) => (
                  <motion.div
                    key={initials}
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      visible: { opacity: 1, x: 0 },
                    }}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-white border-2 border-dark"
                    style={{ zIndex: 4 - i }}
                  >
                    {initials}
                  </motion.div>
                ))}
              </motion.div>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
              >
                Trusted by <strong className="text-gray-300">10,000+</strong> users
              </motion.span>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
          <motion.div
            className="w-1.5 h-3 rounded-full bg-primary-light"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}

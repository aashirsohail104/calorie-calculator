import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import Button from '../components/Button'
import ScrollReveal from '../components/ScrollReveal'

export default function CTASection() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 mesh-gradient" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <div className="glass rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-sm text-primary-light mb-6">
                <Sparkles className="w-4 h-4" />
                Start Your Journey Today
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Start Calculating Your{' '}
                <span className="gradient-text">Calories Today</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
                Join thousands of users who have transformed their approach to nutrition.
                Get your personalized calorie recommendations in seconds.
              </p>
              <Button
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
                onClick={() => document.querySelector('#calculator')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Calculate Now
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

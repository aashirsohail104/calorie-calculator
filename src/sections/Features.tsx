import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import ScrollReveal from '../components/ScrollReveal'
import { FEATURES } from '../data/features'

export default function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 mesh-gradient opacity-30" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Powerful Features"
          subtitle="Everything you need to track your nutrition and reach your health goals."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass rounded-2xl p-6 glass-hover group h-full"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-primary-light" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-20 glass rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Why Choose Us?
                </h2>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  We combine scientifically validated formulas with modern design to deliver
                  the most accurate and user-friendly nutrition calculator available.
                </p>
                <ul className="space-y-4">
                  {[
                    'Mifflin-St Jeor equation - the gold standard',
                    'Personalized macro splits for any goal',
                    'Real-time calculations with instant results',
                    'Beautiful visualizations and charts',
                    'Privacy-first - no data stored or shared',
                  ].map(item => (
                    <li key={item} className="flex items-start gap-3 text-gray-300">
                      <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="w-2 h-2 rounded-full bg-primary-light" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="glass rounded-2xl p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 bg-white/10 rounded-full w-3/4" />
                    <div className="h-4 bg-white/10 rounded-full w-1/2" />
                    <div className="h-4 bg-white/10 rounded-full w-5/6" />
                    <div className="h-4 bg-white/5 rounded-full w-2/3" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2">
                    {[40, 70, 55].map((w, i) => (
                      <div key={i} className="h-20 rounded-lg bg-gradient-to-t from-primary/30 to-primary/10" style={{ opacity: 0.3 + i * 0.2 }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

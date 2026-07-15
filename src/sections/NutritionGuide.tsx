import { motion } from 'framer-motion'
import { Apple, Beef, Wheat, Droplets } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'

const GUIDES = [
  {
    icon: Apple,
    title: 'Proteins',
    color: 'from-primary to-emerald-600',
    items: [
      'Lean meats: chicken, turkey, fish',
      'Plant-based: tofu, lentils, beans',
      'Dairy: Greek yogurt, cottage cheese',
      'Eggs and protein supplements',
    ],
  },
  {
    icon: Wheat,
    title: 'Carbohydrates',
    color: 'from-accent to-lime-600',
    items: [
      'Whole grains: oats, quinoa, brown rice',
      'Fruits: berries, apples, bananas',
      'Vegetables: leafy greens, broccoli',
      'Legumes: chickpeas, black beans',
    ],
  },
  {
    icon: Beef,
    title: 'Healthy Fats',
    color: 'from-blue-500 to-cyan-500',
    items: [
      'Avocados and olive oil',
      'Nuts: almonds, walnuts, cashews',
      'Seeds: chia, flax, pumpkin',
      'Fatty fish: salmon, mackerel',
    ],
  },
  {
    icon: Droplets,
    title: 'Hydration',
    color: 'from-sky-500 to-indigo-500',
    items: [
      'Water: 30-35ml per kg bodyweight',
      'Herbal teas and infused water',
      'Electrolytes during exercise',
      'Limit sugary drinks and alcohol',
    ],
  },
]

export default function NutritionGuide() {
  return (
    <section id="nutrition" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 mesh-gradient opacity-30" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Nutrition Guide"
          subtitle="Evidence-based nutrition recommendations to support your health goals."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GUIDES.map((guide, i) => (
            <ScrollReveal key={guide.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass rounded-2xl p-6 glass-hover h-full"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${guide.color} flex items-center justify-center mb-4`}>
                  <guide.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{guide.title}</h3>
                <ul className="space-y-2">
                  {guide.items.map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-light mt-1.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

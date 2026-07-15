import { motion } from 'framer-motion'
import { Flame, Beef, Wheat, Droplets, Heart, Ruler, Dumbbell } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import AnimatedCounter from '../components/AnimatedCounter'
import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import type { CalculatorResults } from '../utils/calculations'

interface ResultsProps {
  results: CalculatorResults
}

function ResultCard({
  icon: Icon,
  label,
  value,
  suffix = '',
  prefix = '',
  color,
  delay = 0,
}: {
  icon: typeof Flame
  label: string
  value: number
  suffix?: string
  prefix?: string
  color: string
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass rounded-2xl p-6 glass-hover group cursor-default"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <span className="text-sm text-gray-400">{label}</span>
      </div>
      <div className="text-3xl sm:text-4xl font-bold text-white">
        {prefix}
        <AnimatedCounter end={value} duration={1500} />
        {suffix}
      </div>
    </motion.div>
  )
}

export default function Results({ results }: ResultsProps) {
  const macroData = [
    { name: 'Protein', value: results.protein * 4, color: '#059669' },
    { name: 'Carbs', value: results.carbs * 4, color: '#84cc16' },
    { name: 'Fat', value: results.fat * 9, color: '#34d399' },
  ]

  const totalMacroCalories = macroData.reduce((s, d) => s + d.value, 0)
  const macroPercentages = macroData.map(d => ({
    ...d,
    percentage: Math.round((d.value / totalMacroCalories) * 100),
  }))

  const bmiColor =
    results.bmi < 18.5 ? 'text-yellow-400' :
    results.bmi < 25 ? 'text-green-400' :
    results.bmi < 30 ? 'text-orange-400' :
    'text-red-400'

  const bmiProgress = Math.min((results.bmi / 40) * 100, 100)

  return (
    <section className="relative py-24 lg:py-32">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Your Results"
          subtitle="Personalized nutrition metrics based on your inputs."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <ResultCard icon={Flame} label="Daily Calories" value={results.adjustedCalories} suffix=" kcal" color="bg-gradient-to-br from-orange-500 to-red-500" delay={0} />
          <ResultCard icon={Beef} label="Protein" value={results.protein} suffix=" g" color="bg-gradient-to-br from-primary to-emerald-600" delay={0.1} />
          <ResultCard icon={Wheat} label="Carbs" value={results.carbs} suffix=" g" color="bg-gradient-to-br from-accent to-lime-600" delay={0.2} />
          <ResultCard icon={Dumbbell} label="Fat" value={results.fat} suffix=" g" color="bg-gradient-to-br from-blue-500 to-cyan-500" delay={0.3} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <ScrollReveal>
            <div className="glass rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-white mb-6">Macronutrient Breakdown</h3>
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="w-48 h-48 flex-shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={macroPercentages}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {macroPercentages.map((_, i) => (
                          <Cell key={i} fill={macroPercentages[i].color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex-1 w-full space-y-4">
                  {macroPercentages.map(m => (
                    <div key={m.name}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-gray-300">{m.name}</span>
                        <span className="text-gray-400">{m.percentage}%</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${m.percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.3 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: m.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="glass rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-white mb-6">BMI Analysis</h3>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className={`text-4xl font-bold ${bmiColor}`}>
                    <AnimatedCounter end={results.bmi} decimals={1} duration={1500} />
                  </div>
                  <div className="text-gray-400">{results.bmiCategory}</div>
                </div>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-4">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${bmiProgress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="h-full rounded-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-400"
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mb-4">
                <span>Underweight</span>
                <span>Normal</span>
                <span>Overweight</span>
                <span>Obese</span>
              </div>
              <p className="text-sm text-gray-400">
                Healthy weight range:{' '}
                <span className="text-white font-medium">
                  {results.idealWeightRange.min} – {results.idealWeightRange.max} kg
                </span>
              </p>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ResultCard icon={Ruler} label="BMR (Basal Metabolic Rate)" value={results.bmr} suffix=" kcal" color="bg-gradient-to-br from-purple-500 to-violet-500" delay={0.4} />
          <ResultCard icon={Droplets} label="Daily Water Intake" value={results.waterIntake.liters} suffix=" L" color="bg-gradient-to-br from-blue-500 to-sky-500" delay={0.5} />
        </div>

        <ScrollReveal delay={0.6}>
          <div className="glass rounded-2xl p-6 sm:p-8 mt-6">
            <h3 className="text-xl font-semibold text-white mb-4">Macronutrient Recommendations</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center p-4 rounded-xl bg-white/5">
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Weight Loss</div>
                <div className="text-2xl font-bold text-primary-light">
                  {Math.round(results.adjustedCalories - 500)}<span className="text-sm text-gray-400"> kcal</span>
                </div>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/5 border border-primary/20">
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Maintenance</div>
                <div className="text-2xl font-bold text-accent">
                  {results.adjustedCalories}<span className="text-sm text-gray-400"> kcal</span>
                </div>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/5">
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Muscle Gain</div>
                <div className="text-2xl font-bold text-primary-light">
                  {Math.round(results.adjustedCalories + 500)}<span className="text-sm text-gray-400"> kcal</span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

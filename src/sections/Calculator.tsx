import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { RotateCcw, Calculator as CalcIcon } from 'lucide-react'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import Results from './Results'
import { calculateCalories, type CalculatorResults } from '../utils/calculations'
import { ACTIVITY_LEVELS, GOALS } from '../constants'

interface FormData {
  age: number
  gender: 'male' | 'female'
  height: number
  weight: number
  activityLevel: string
  goal: string
}

export default function Calculator() {
  const [results, setResults] = useState<CalculatorResults | null>(null)
  const [showResults, setShowResults] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    defaultValues: {
      age: undefined,
      gender: undefined,
      height: undefined,
      weight: undefined,
      activityLevel: undefined,
      goal: undefined,
    },
  })

  const onSubmit = useCallback((data: FormData) => {
    const calculated = calculateCalories(data)
    setResults(calculated)
    setShowResults(true)
    setTimeout(() => {
      document.querySelector('#results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }, [])

  const handleReset = useCallback(() => {
    reset()
    setResults(null)
    setShowResults(false)
  }, [reset])

  const inputClass = (hasError: boolean) =>
    `w-full px-4 py-3 bg-white/5 border ${hasError ? 'border-red-500' : 'border-white/10'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200`

  const labelClass = 'block text-sm font-medium text-gray-300 mb-2'

  const watchGender = watch('gender')
  const watchActivity = watch('activityLevel')
  const watchGoal = watch('goal')

  const radioClass = (checked: boolean) =>
    `flex-1 px-4 py-3 rounded-xl border text-sm font-medium text-center cursor-pointer transition-all duration-200 ${
      checked
        ? 'border-primary bg-primary/20 text-primary-light'
        : 'border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-gray-300'
    }`

  return (
    <section id="calculator" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 mesh-gradient opacity-50" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Calculate Your Calories"
          subtitle="Fill in your details below and get instant, science-based nutrition recommendations."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-2xl p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="age" className={labelClass}>Age</label>
                <input
                  id="age"
                  type="number"
                  {...register('age', { required: 'Age is required', min: { value: 10, message: 'Min 10 years' }, max: { value: 120, message: 'Max 120 years' } })}
                  className={inputClass(!!errors.age)}
                  placeholder="e.g. 25"
                />
                {errors.age && <p className="mt-1 text-xs text-red-400">{errors.age.message}</p>}
              </div>

              <div>
                <label className={labelClass}>Gender</label>
                <div className="flex gap-3">
                  {(['male', 'female'] as const).map(g => (
                    <label key={g} className={radioClass(watchGender === g)}>
                      <input
                        type="radio"
                        value={g}
                        {...register('gender', { required: 'Select gender' })}
                        className="sr-only"
                      />
                      <span className="capitalize">{g}</span>
                    </label>
                  ))}
                </div>
                {errors.gender && <p className="mt-1 text-xs text-red-400">{errors.gender.message}</p>}
              </div>

              <div>
                <label htmlFor="height" className={labelClass}>Height (cm)</label>
                <input
                  id="height"
                  type="number"
                  step="0.1"
                  {...register('height', { required: 'Height is required', min: { value: 50, message: 'Min 50 cm' }, max: { value: 300, message: 'Max 300 cm' } })}
                  className={inputClass(!!errors.height)}
                  placeholder="e.g. 175"
                />
                {errors.height && <p className="mt-1 text-xs text-red-400">{errors.height.message}</p>}
              </div>

              <div>
                <label htmlFor="weight" className={labelClass}>Weight (kg)</label>
                <input
                  id="weight"
                  type="number"
                  step="0.1"
                  {...register('weight', { required: 'Weight is required', min: { value: 20, message: 'Min 20 kg' }, max: { value: 500, message: 'Max 500 kg' } })}
                  className={inputClass(!!errors.weight)}
                  placeholder="e.g. 70"
                />
                {errors.weight && <p className="mt-1 text-xs text-red-400">{errors.weight.message}</p>}
              </div>
            </div>

            <div>
              <label className={labelClass}>Activity Level</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {ACTIVITY_LEVELS.map(a => (
                  <label key={a.value} className={radioClass(watchActivity === a.value)}>
                    <input
                      type="radio"
                      value={a.value}
                      {...register('activityLevel', { required: 'Select activity level' })}
                      className="sr-only"
                    />
                    <div>
                      <div className="font-medium">{a.label}</div>
                      <div className="text-xs opacity-60 mt-0.5">{a.description}</div>
                    </div>
                  </label>
                ))}
              </div>
              {errors.activityLevel && <p className="mt-1 text-xs text-red-400">{errors.activityLevel.message}</p>}
            </div>

            <div>
              <label className={labelClass}>Your Goal</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {GOALS.map(g => (
                  <label key={g.value} className={radioClass(watchGoal === g.value)}>
                    <input
                      type="radio"
                      value={g.value}
                      {...register('goal', { required: 'Select your goal' })}
                      className="sr-only"
                    />
                    <div>
                      <div className="font-medium">{g.label}</div>
                      <div className="text-xs opacity-60 mt-0.5">{g.description}</div>
                    </div>
                  </label>
                ))}
              </div>
              {errors.goal && <p className="mt-1 text-xs text-red-400">{errors.goal.message}</p>}
            </div>

            <div className="flex gap-4 pt-2">
              <Button type="submit" size="lg" icon={<CalcIcon className="w-5 h-5" />} className="flex-1" loading={isSubmitting}>
                Calculate
              </Button>
              <Button type="button" variant="secondary" size="lg" icon={<RotateCcw className="w-5 h-5" />} onClick={handleReset}>
                Reset
              </Button>
            </div>
          </form>
        </motion.div>
      </div>

      {showResults && results && (
        <div id="results">
          <Results results={results} />
        </div>
      )}
    </section>
  )
}

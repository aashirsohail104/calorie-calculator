export const ACTIVITY_LEVELS = [
  { value: 'sedentary', label: 'Sedentary', description: 'Little or no exercise' },
  { value: 'light', label: 'Lightly Active', description: '1-3 days/week' },
  { value: 'moderate', label: 'Moderately Active', description: '3-5 days/week' },
  { value: 'active', label: 'Very Active', description: '6-7 days/week' },
  { value: 'extreme', label: 'Extremely Active', description: '2x/day or intense' },
] as const

export const GOALS = [
  { value: 'lose', label: 'Lose Weight', description: 'Calorie deficit' },
  { value: 'maintain', label: 'Maintain Weight', description: 'Balanced calories' },
  { value: 'gain', label: 'Gain Weight', description: 'Calorie surplus' },
] as const

export const ACTIVITY_MULTIPLIERS: Record<string, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  extreme: 1.9,
}

export const GOAL_ADJUSTMENTS: Record<string, number> = {
  lose: -500,
  maintain: 0,
  gain: 500,
}

export const MACRO_SPLITS: Record<string, { protein: number; carbs: number; fat: number }> = {
  lose: { protein: 0.35, carbs: 0.35, fat: 0.30 },
  maintain: { protein: 0.30, carbs: 0.45, fat: 0.25 },
  gain: { protein: 0.35, carbs: 0.40, fat: 0.25 },
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'Features', href: '#features' },
  { label: 'Nutrition Guide', href: '#nutrition' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

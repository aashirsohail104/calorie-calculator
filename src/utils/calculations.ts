import { ACTIVITY_MULTIPLIERS, GOAL_ADJUSTMENTS, MACRO_SPLITS } from '../constants'

interface CalculatorInput {
  age: number
  gender: 'male' | 'female'
  height: number
  weight: number
  activityLevel: string
  goal: string
}

export interface CalculatorResults {
  bmr: number
  tdee: number
  adjustedCalories: number
  protein: number
  carbs: number
  fat: number
  bmi: number
  bmiCategory: string
  idealWeightRange: { min: number; max: number }
  waterIntake: { liters: number; glasses: number }
}

function calculateBMR(age: number, gender: string, height: number, weight: number): number {
  if (gender === 'male') {
    return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
  }
  return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age)
}

function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return 'Underweight'
  if (bmi < 24.9) return 'Normal'
  if (bmi < 29.9) return 'Overweight'
  return 'Obese'
}

export function calculateCalories(input: CalculatorInput): CalculatorResults {
  const bmr = calculateBMR(input.age, input.gender, input.height, input.weight)
  const multiplier = ACTIVITY_MULTIPLIERS[input.activityLevel] || 1.2
  const tdee = Math.round(bmr * multiplier)
  const adjustment = GOAL_ADJUSTMENTS[input.goal] || 0
  const adjustedCalories = Math.round(tdee + adjustment)

  const splits = MACRO_SPLITS[input.goal] || MACRO_SPLITS.maintain
  const protein = Math.round((adjustedCalories * splits.protein) / 4)
  const carbs = Math.round((adjustedCalories * splits.carbs) / 4)
  const fat = Math.round((adjustedCalories * splits.fat) / 9)

  const heightM = input.height / 100
  const bmi = Math.round((input.weight / (heightM * heightM)) * 10) / 10
  const bmiCategory = getBMICategory(bmi)

  const idealMin = Math.round(18.5 * heightM * heightM)
  const idealMax = Math.round(24.9 * heightM * heightM)

  const waterLiters = Math.round(input.weight * 0.033 * 10) / 10
  const waterGlasses = Math.ceil(waterLiters / 0.25)

  return {
    bmr: Math.round(bmr),
    tdee,
    adjustedCalories,
    protein,
    carbs,
    fat,
    bmi,
    bmiCategory,
    idealWeightRange: { min: idealMin, max: idealMax },
    waterIntake: { liters: waterLiters, glasses: waterGlasses },
  }
}

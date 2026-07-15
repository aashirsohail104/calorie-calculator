import { FiActivity, FiZap, FiMonitor, FiTrendingUp, FiHeart, FiDroplet } from 'react-icons/fi'
import type { IconType } from 'react-icons'

export interface Feature {
  icon: IconType
  title: string
  description: string
}

export const FEATURES: Feature[] = [
  {
    icon: FiHeart,
    title: 'Accurate Calculations',
    description: 'Science-based Mifflin-St Jeor formula used by healthcare professionals worldwide.',
  },
  {
    icon: FiActivity,
    title: 'Activity Tracking',
    description: 'Five activity levels from sedentary to extremely active for precise results.',
  },
  {
    icon: FiZap,
    title: 'Fast Performance',
    description: 'Lightning-fast calculations with instant results and smooth animations.',
  },
  {
    icon: FiMonitor,
    title: 'Responsive Design',
    description: 'Perfectly optimized for all devices from mobile to ultra-wide displays.',
  },
  {
    icon: FiTrendingUp,
    title: 'Goal-Based Planning',
    description: 'Personalized recommendations for weight loss, maintenance, or muscle gain.',
  },
  {
    icon: FiDroplet,
    title: 'Water Intake',
    description: 'Daily hydration recommendations based on your body weight and activity.',
  },
  {
    icon: FiHeart,
    title: 'BMI Analysis',
    description: 'Comprehensive BMI calculation with category classification and healthy ranges.',
  },
  {
    icon: FiActivity,
    title: 'Nutrition Breakdown',
    description: 'Detailed macronutrient distribution with interactive charts and visualizations.',
  },
]

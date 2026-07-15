import { Calculator } from 'lucide-react'
import { FaGithub, FaXTwitter, FaInstagram, FaFacebook } from 'react-icons/fa6'
import { NAV_LINKS } from '../constants'

const RESOURCES = [
  { label: 'BMI Guide', href: '#' },
  { label: 'Macro Calculator', href: '#' },
  { label: 'Nutrition Blog', href: '#' },
  { label: 'Fitness Tips', href: '#' },
]

const SOCIALS = [
  { icon: FaGithub, href: '#', label: 'GitHub' },
  { icon: FaXTwitter, href: '#', label: 'Twitter' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaFacebook, href: '#', label: 'Facebook' },
]

export default function Footer() {
  const handleClick = (href: string) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href)
      el?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer id="contact" className="relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <button
              onClick={() => handleClick('#home')}
              className="flex items-center gap-2 group mb-4"
              aria-label="Home"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Calculator className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">CalCalc</span>
            </button>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Calculate your daily calorie needs with precision. Science-based nutrition
              calculations for your health and fitness journey.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => handleClick(link.href)}
                    className="text-sm text-gray-400 hover:text-primary-light transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Resources</h4>
            <ul className="space-y-3">
              {RESOURCES.map(r => (
                <li key={r.label}>
                  <a href={r.href} className="text-sm text-gray-400 hover:text-primary-light transition-colors duration-200">
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary-light transition-colors duration-200">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary-light transition-colors duration-200">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary-light transition-colors duration-200">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} CalCalc. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {SOCIALS.map(s => {
              const Icon = s.icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary/20 hover:text-primary-light transition-all duration-200"
                  aria-label={s.label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}

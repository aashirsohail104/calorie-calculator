# Calorie Calculator

A modern, science-based calorie calculator web application built with React, TypeScript, and Tailwind CSS. Calculate your daily calorie requirements, macronutrient breakdown, BMI, and hydration recommendations based on your unique profile.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## Live Demo

**[View Live Demo](https://haroon786.github.io/calorie-calculator)** (after deployment)

---

## Features

- **Daily Calorie Calculation** — Get accurate TDEE (Total Daily Energy Expenditure) based on age, gender, weight, height, activity level, and goals
- **Macronutrient Breakdown** — Personalized protein, carbohydrate, and fat recommendations
- **BMI Analysis** — Calculate and interpret your Body Mass Index
- **Hydration Recommendations** — Daily water intake suggestions based on your profile
- **Interactive Charts** — Visualize your macronutrient distribution with pie charts
- **Animated Results** — Smooth counter animations for calculated values
- **Responsive Design** — Optimized for desktop, tablet, and mobile
- **Dark Mode** — Premium dark theme with glass morphism effects
- **Background Video** — Dynamic video background with animated gradient overlay
- **Mobile Navigation** — Hamburger menu with animated slide-in drawer

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **TypeScript** | Type safety |
| **Vite 8** | Build tool and dev server |
| **Tailwind CSS v4** | Utility-first styling |
| **Framer Motion** | Animations and transitions |
| **React Hook Form** | Form state management |
| **Recharts** | Data visualization |
| **Lucide React** | Icon library |
| **React CountUp** | Animated number counters |

---

## Installation

Clone the repository:

```bash
git clone https://github.com/haroon786/calorie-calculator.git
cd calorie-calculator
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## Project Structure

```
calorie-calculator/
├── public/                  # Static assets
│   ├── favicon.svg
│   ├── icons.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.tsx       # Navigation with responsive hamburger
│   │   ├── Button.tsx       # Reusable button component
│   │   ├── Footer.tsx       # Site footer
│   │   ├── ScrollReveal.tsx # Scroll-triggered animation wrapper
│   │   ├── SectionHeading.tsx
│   │   ├── AnimatedCounter.tsx
│   │   └── BackgroundEffects.tsx
│   ├── sections/            # Page sections
│   │   ├── Hero.tsx         # Hero with video background + CTA
│   │   ├── Features.tsx     # Feature cards
│   │   ├── Calculator.tsx   # Main calorie calculator form
│   │   ├── Results.tsx      # Animated results display
│   │   ├── NutritionGuide.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FAQ.tsx          # Accordion FAQ
│   │   └── CTASection.tsx   # Call-to-action section
│   ├── utils/               # Business logic
│   │   └── calculations.ts  # Calorie, BMI, macro calculations
│   ├── constants/           # App constants
│   ├── data/                # Static data (features, testimonials, FAQ)
│   ├── hooks/               # Custom React hooks
│   ├── App.tsx              # Root application component
│   └── main.tsx             # Entry point
├── .github/workflows/       # CI/CD pipeline
│   └── deploy.yml           # GitHub Pages deployment workflow
├── vite.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## Responsive Design

| Breakpoint | Target |
|---|---|
| **Mobile** (< 640px) | Single column, hamburger navigation |
| **Tablet** (640-1024px) | 2-column grids, condensed layout |
| **Desktop** (1024px+) | Full layout, 4-column grids, floating badges |

---

## Performance

- **60 FPS animations** using GPU-accelerated transforms
- **Code splitting** via React.lazy for optimal bundle size
- **Lazy-loaded video** with poster fallback
- **Passive scroll listeners** for smooth scrolling performance
- **Optimized re-renders** with React.memo and useCallback
- **Debounced resize handlers** for responsive logic

---

## Accessibility

- Semantic HTML with `role` and `aria-*` attributes
- Keyboard-navigable navigation and forms
- Focus-visible ring indicators on interactive elements
- `prefers-reduced-motion` respected in animations
- Proper heading hierarchy (h1 → h6)
- Alt text on all decorative elements
- Color contrast ratios meeting WCAG guidelines

---

## Browser Support

- Chrome 90+
- Firefox 90+
- Safari 15+
- Edge 90+
- Opera 76+

---

## Future Improvements

- [ ] PWA support with offline caching
- [ ] User accounts and saved calculations
- [ ] Meal tracking and food diary
- [ ] Export results as PDF
- [ ] Dark/light theme toggle
- [ ] i18n internationalization
- [ ] Unit conversion (imperial/metric toggle)
- [ ] Advanced analytics dashboard

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## Author

**Haroon** — [GitHub Profile](https://github.com/haroon786)

Project Link: [https://github.com/haroon786/calorie-calculator](https://github.com/haroon786/calorie-calculator)

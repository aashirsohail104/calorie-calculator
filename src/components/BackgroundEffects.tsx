import { useMemo } from 'react'

function Particle({ index }: { index: number }) {
  const style = useMemo(() => ({
    left: `${(index * 17 + 7) % 100}%`,
    top: `${(index * 23 + 11) % 100}%`,
    width: `${2 + (index % 3)}px`,
    height: `${2 + (index % 3)}px`,
    animationDelay: `${(index * 0.7) % 5}s`,
    animationDuration: `${4 + (index % 4)}s`,
  }), [index])

  return (
    <div
      className="absolute rounded-full bg-primary/20 animate-pulse"
      style={style}
    />
  )
}

export default function BackgroundEffects() {
  const particles = useMemo(() =>
    Array.from({ length: 30 }, (_, i) => i),
  [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent/10 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[128px]" />
      {particles.map(i => (
        <Particle key={i} index={i} />
      ))}
    </div>
  )
}

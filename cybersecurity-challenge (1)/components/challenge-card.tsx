interface ChallengeCardProps {
  number: number
  title: string
  locked: boolean
  completed: boolean
}

export default function ChallengeCard({ number, title, locked, completed }: ChallengeCardProps) {
  return (
    <div
      className={`border-2 p-6 transition-all duration-300 ${
        locked
          ? "border-gray-600 text-gray-500 cyber-glow"
          : completed
            ? "border-secondary cyber-glow-blue pulse-glow"
            : "border-foreground cyber-glow"
      }`}
    >
      <div className="text-sm uppercase tracking-widest text-muted-foreground mb-2">Challenge {number}</div>
      <h2 className="text-2xl font-bold mb-4">{title}</h2>

      {locked ? (
        <div className="flex items-center gap-2 text-sm">
          <span className="text-lg">🔒</span>
          <span>LOCKED - Complete Challenge {number - 1} First</span>
        </div>
      ) : completed ? (
        <div className="flex items-center gap-2 text-secondary text-sm">
          <span className="text-lg">✓</span>
          <span>COMPLETED</span>
        </div>
      ) : (
        <div className="text-sm text-foreground">{"> "}Click to begin challenge</div>
      )}
    </div>
  )
}

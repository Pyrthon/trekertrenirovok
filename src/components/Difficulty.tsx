interface DifficultyProps {
  value: number
}

const MAX_DIFFICULTY = 5

export default function Difficulty({ value }: DifficultyProps) {
  const filled = Math.max(0, Math.min(MAX_DIFFICULTY, value))

  return (
    <span className="difficulty" title={`Сложность ${filled} из ${MAX_DIFFICULTY}`}>
      <span className="difficulty__dots" aria-hidden="true">
        {'●'.repeat(filled)}
        {'○'.repeat(MAX_DIFFICULTY - filled)}
      </span>
      <span className="difficulty__value">
        {filled} из {MAX_DIFFICULTY}
      </span>
    </span>
  )
}

interface SummaryCardsProps {
  totalCount: number
  completedCount: number
  totalMinutes: number
  totalCalories: number
  averageDifficulty: number
}

export default function SummaryCards({
  totalCount,
  completedCount,
  totalMinutes,
  totalCalories,
  averageDifficulty,
}: SummaryCardsProps) {
  return (
    <section className="summary-grid" aria-label="Сводка по тренировкам">
      <article className="summary-card">
        <p className="summary-card__label">Тренировок в списке</p>
        <p className="summary-card__value">{totalCount}</p>
        <p className="summary-card__hint">запланировано и выполнено</p>
      </article>
      <article className="summary-card">
        <p className="summary-card__label">Выполнено</p>
        <p className="summary-card__value">{completedCount}</p>
        <p className="summary-card__hint">из {totalCount} записей</p>
      </article>
      <article className="summary-card">
        <p className="summary-card__label">Время в зале</p>
        <p className="summary-card__value">{totalMinutes}</p>
        <p className="summary-card__hint">минут суммарно</p>
      </article>
      <article className="summary-card">
        <p className="summary-card__label">Калории</p>
        <p className="summary-card__value">{totalCalories}</p>
        <p className="summary-card__hint">сожжено на выполненных</p>
      </article>
      <article className="summary-card">
        <p className="summary-card__label">Средняя сложность</p>
        <p className="summary-card__value">{averageDifficulty.toFixed(1)}</p>
        <p className="summary-card__hint">из 5 по выполненным</p>
      </article>
    </section>
  )
}

interface LoadingProps {
  message?: string
}

export default function Loading({ message = 'Загрузка...' }: LoadingProps) {
  return (
    <div className="loading" role="status" aria-live="polite">
      <span className="loading__spinner" aria-hidden="true" />
      <p className="loading__text">{message}</p>
    </div>
  )
}

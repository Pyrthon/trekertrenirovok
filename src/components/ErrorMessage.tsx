interface ErrorMessageProps {
  message: string
  onRetry: () => void
}

export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="error" role="alert">
      <p className="error__text">{message}</p>
      <button type="button" className="error__retry" onClick={onRetry}>
        Повторить
      </button>
    </div>
  )
}

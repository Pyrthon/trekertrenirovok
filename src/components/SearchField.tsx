interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function SearchField({
  value,
  onChange,
  placeholder = 'Например, жим или плавание',
}: SearchFieldProps) {
  return (
    <div className="search">
      <input
        className="search__input"
        type="search"
        value={value}
        placeholder={placeholder}
        aria-label="Поиск по тренировкам"
        onChange={(event) => onChange(event.target.value)}
      />
      {value.length > 0 && (
        <button
          type="button"
          className="search__clear"
          aria-label="Очистить поиск"
          onClick={() => onChange('')}
        >
          Очистить
        </button>
      )}
    </div>
  )
}

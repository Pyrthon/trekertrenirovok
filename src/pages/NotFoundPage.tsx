import { Link } from 'react-router-dom'
import SectionPage from '../components/SectionPage'

export default function NotFoundPage() {
  return (
    <SectionPage
      eyebrow="Раздел не найден"
      title="Страница не найдена"
      lead="Похоже, такого адреса в приложении нет. Проверьте ссылку или вернитесь на главную страницу."
    >
      <p className="muted">
        <Link className="link" to="/">
          Вернуться на главную страницу
        </Link>
      </p>
    </SectionPage>
  )
}

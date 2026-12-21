import { Link } from 'react-router-dom';
import { ArrowLeftIcon } from '../components/GothicIcons';

export function NotFoundPage() {
  return (
    <main className="detail-page">
      <section className="empty-vault">
        <p className="empty-vault__sigil" aria-hidden="true">
          IV · ZERO · IV
        </p>
        <h1 className="empty-vault__title">Зал не найден (404)</h1>
        <p className="empty-vault__text">
          Запрошенная страница затерялась в катакомбах архива.
        </p>
        <Link to="/" className="gothic-btn gothic-btn--gold">
          <ArrowLeftIcon width={16} height={16} />
          <span>Вернуться на главную</span>
        </Link>
      </section>
    </main>
  );
}

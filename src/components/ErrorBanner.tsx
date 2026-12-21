import { WarningSigilIcon } from './GothicIcons';

interface ErrorBannerProps {
  message: string;
  onRetry: () => void;
}

export function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <section className="error-sanctum" role="alert">
      <div className="error-sanctum__icon">
        <WarningSigilIcon width={32} height={32} />
      </div>
      <div className="error-sanctum__content">
        <h2 className="error-sanctum__title">Нарушена связь с архивом</h2>
        <p className="error-sanctum__message">{message}</p>
      </div>
      <button
        type="button"
        className="gothic-btn gothic-btn--crimson"
        onClick={onRetry}
      >
        Повторить запрос
      </button>
    </section>
  );
}

import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Hero Block */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Таролог Влад</h1>
        <p className={styles.heroSubtitle}>
          Помогаю разобраться в отношениях, жизненных ситуациях и перспективах будущего
        </p>
        <div className={styles.heroButtons}>
          <a 
            href="https://wa.me/79000000000" 
            className={`${styles.button} ${styles.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Написать в WhatsApp
          </a>
          <a 
            href="https://t.me/username" 
            className={`${styles.button} ${styles.telegram}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Telegram
          </a>
        </div>
      </section>

      {/* Services Block */}
      <section className={styles.services}>
        <h2 className={styles.sectionTitle}>Услуги</h2>
        <div className={styles.servicesGrid}>
          <div className={styles.serviceCard}>
            <h3 className={styles.serviceCardTitle}>Любовные отношения</h3>
            <p className={styles.serviceCardDescription}>
              Анализ совместимости, перспективы развития отношений, поиск причин конфликтов
            </p>
          </div>
          <div className={styles.serviceCard}>
            <h3 className={styles.serviceCardTitle}>Анализ ситуации</h3>
            <p className={styles.serviceCardDescription}>
              Разбор сложных жизненных ситуаций, поиск выхода и рекомендаций
            </p>
          </div>
          <div className={styles.serviceCard}>
            <h3 className={styles.serviceCardTitle}>Просмотр будущего</h3>
            <p className={styles.serviceCardDescription}>
              Прогноз на ближайшее и отдалённое будущее в различных сферах жизни
            </p>
          </div>
          <div className={styles.serviceCard}>
            <h3 className={styles.serviceCardTitle}>Диагностика негатива</h3>
            <p className={styles.serviceCardDescription}>
              Выявление негативных программ, сглазов, порч и способы их устранения
            </p>
          </div>
        </div>
      </section>

      {/* Reviews Block */}
      <section className={styles.reviews}>
        <h2 className={styles.sectionTitle}>Отзывы</h2>
        <div className={styles.reviewsGrid}>
          <div className={styles.reviewCard}>
            <p className={styles.reviewText}>
              «Влад помог мне разобраться в сложной ситуации с партнёром. Его советы оказались очень полезными, и теперь у нас всё налаживается!»
            </p>
            <p className={styles.reviewAuthor}>— Анна, Москва</p>
          </div>
          <div className={styles.reviewCard}>
            <p className={styles.reviewText}>
              «Обращался за просмотром будущего. Всё сбылось именно так, как было сказано. Очень точный специалист!»
            </p>
            <p className={styles.reviewAuthor}>— Дмитрий, Санкт-Петербург</p>
          </div>
          <div className={styles.reviewCard}>
            <p className={styles.reviewText}>
              «Благодаря диагностике негатива я поняла, что мешало мне двигаться вперёд. После чистки жизнь изменилась к лучшему.»
            </p>
            <p className={styles.reviewAuthor}>— Елена, Казань</p>
          </div>
        </div>
      </section>

      {/* Articles Block */}
      <section className={styles.articles}>
        <h2 className={styles.sectionTitle}>Последние статьи</h2>
        <div className={styles.articlesGrid}>
          <article className={styles.articleCard}>
            <h3 className={styles.articleCardTitle}>Как подготовиться к раскладу Таро</h3>
            <p className={styles.articleCardExcerpt}>
              Советы по правильной настройке перед сеансом гадания для получения наиболее точных ответов...
            </p>
            <a href="/articles/preparation" className={styles.articleLink}>
              Читать далее →
            </a>
          </article>
          <article className={styles.articleCard}>
            <h3 className={styles.articleCardTitle}>Значение старших арканов</h3>
            <p className={styles.articleCardExcerpt}>
              Подробный разбор каждого старшего аркана Таро и их влияние на различные сферы жизни...
            </p>
            <a href="/articles/major-arcana" className={styles.articleLink}>
              Читать далее →
            </a>
          </article>
          <article className={styles.articleCard}>
            <h3 className={styles.articleCardTitle}>Таро и отношения: что можно узнать</h3>
            <p className={styles.articleCardExcerpt}>
              Какие вопросы об отношениях можно задать картам и как правильно интерпретировать ответы...
            </p>
            <a href="/articles/tarot-relationships" className={styles.articleLink}>
              Читать далее →
            </a>
          </article>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p className={styles.footerText}>© 2024 Таролог Влад. Все права защищены.</p>
          <div className={styles.footerLinks}>
            <a href="/privacy" className={styles.footerLink}>Политика конфиденциальности</a>
            <a href="/terms" className={styles.footerLink}>Условия использования</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

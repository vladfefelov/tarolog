import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

interface ArticleData {
  slug: string;
  title: string;
  date: string;
  coverImage: string;
  content: string;
  excerpt: string;
}

interface RelatedArticle {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
}

// Пример данных статьи (в реальном проекте получать из CMS или файловой системы)
const articleData: ArticleData = {
  slug: 'kak-podgotovitsya-k-raskladu-taro',
  title: 'Как подготовиться к раскладу Таро: советы начинающим',
  date: '2025-01-15',
  coverImage: '/images/article-cover.jpg',
  excerpt: 'Узнайте, как правильно настроиться перед сеансом Таро и получить максимально точные ответы на свои вопросы.',
  content: `
    <p>Таро — это древняя система мудрости, которая помогает заглянуть в глубины подсознания и получить ответы на волнующие вопросы. Однако чтобы расклад был максимально точным и полезным, важно правильно к нему подготовиться.</p>
    
    <h2>1. Сформулируйте вопрос</h2>
    <p>Перед тем как обратиться к картам, чётко определите, что именно вы хотите узнать. Вопрос должен быть конкретным, но при этом открытым для различных вариантов ответа.</p>
    <p>Избегайте вопросов в формате «да/нет». Вместо «Любит ли он меня?» лучше спросить «Что он чувствует ко мне?».</p>
    
    <h2>2. Создайте спокойную обстановку</h2>
    <p>Найдите тихое место, где вас никто не побеспокоит. Можно зажечь свечу, включить тихую музыку или использовать благовония для создания атмосферы.</p>
    
    <h2>3. Настройтесь внутренне</h2>
    <p>Перед раскладом сделайте несколько глубоких вдохов, очистите мысли от суеты. Важно быть в спокойном эмоциональном состоянии.</p>
    
    <h2>4. Доверяйте своей интуиции</h2>
    <p>При трактовке карт прислушивайтесь к своим первым впечатлениям. Часто интуитивное понимание оказывается самым точным.</p>
    
    <h2>5. Ведите дневник</h2>
    <p>Записывайте свои расклады и их результаты. Это поможет отслеживать закономерности и лучше понимать язык карт.</p>
    
    <p>Помните: Таро — это инструмент самопознания, а не приговор. Карты показывают тенденции, но окончательное решение всегда остаётся за вами.</p>
  `,
};

const relatedArticles: RelatedArticle[] = [
  {
    slug: 'znachenie-starshego-arkana-shut',
    title: 'Значение Старшего Аркана Шут',
    excerpt: 'Подробная трактовка карты Шут в различных раскладах и её влияние на ситуацию.',
    date: '2025-01-10',
  },
  {
    slug: 'rasklad-na-otnosheniya',
    title: 'Расклад на отношения: три карты',
    excerpt: 'Простой и эффективный расклад для анализа текущей ситуации в любви.',
    date: '2025-01-08',
  },
  {
    slug: 'kak-vybrat-svoyu-kolodu',
    title: 'Как выбрать свою первую колоду Таро',
    excerpt: 'Советы по выбору идеальной колоды для начинающих тарологов.',
    date: '2025-01-05',
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${articleData.title} | Таролог Влад`,
    description: articleData.excerpt,
    openGraph: {
      title: articleData.title,
      description: articleData.excerpt,
      type: 'article',
      publishedTime: articleData.date,
      images: [articleData.coverImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: articleData.title,
      description: articleData.excerpt,
      images: [articleData.coverImage],
    },
  };
}

export default function ArticlePage() {
  const formattedDate = new Date(articleData.date).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <main className={styles.container}>
      {/* Заголовок и дата */}
      <header className={styles.header}>
        <h1 className={styles.title}>{articleData.title}</h1>
        <time className={styles.date} dateTime={articleData.date}>
          Опубликовано: {formattedDate}
        </time>
      </header>

      {/* Обложка */}
      <div className={styles.coverContainer}>
        <div className={styles.coverPlaceholder}>
          <span>{articleData.title}</span>
        </div>
      </div>

      {/* Содержание статьи */}
      <article 
        className={styles.content}
        dangerouslySetInnerHTML={{ __html: articleData.content }}
      />

      {/* Кнопка WhatsApp после первого экрана */}
      <section className={styles.whatsappSection}>
        <p className={styles.whatsappText}>
          Хотите получить персональный расклад? Напишите мне в WhatsApp!
        </p>
        <a 
          href="https://wa.me/79000000000" 
          className={styles.whatsappButton}
          target="_blank"
          rel="noopener noreferrer"
        >
          Написать в WhatsApp
        </a>
      </section>

      {/* Продолжение статьи (для примера дублируем контент) */}
      <article className={styles.content}>
        <h2>Дополнительные рекомендации</h2>
        <p>Практикуйтесь регулярно, изучайте значения карт, но не бойтесь выходить за рамки традиционных трактовок. Каждая колода уникальна и требует индивидуального подхода.</p>
      </article>

      {/* Похожие статьи */}
      <section className={styles.relatedSection}>
        <h2 className={styles.sectionTitle}>Похожие статьи</h2>
        <div className={styles.relatedGrid}>
          {relatedArticles.map((article) => (
            <Link 
              key={article.slug} 
              href={`/article/${article.slug}`}
              className={styles.relatedCard}
            >
              <h3 className={styles.relatedTitle}>{article.title}</h3>
              <p className={styles.relatedExcerpt}>{article.excerpt}</p>
              <time className={styles.relatedDate} dateTime={article.date}>
                {new Date(article.date).toLocaleDateString('ru-RU', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </time>
            </Link>
          ))}
        </div>
      </section>

      {/* Подписка на Telegram */}
      <section className={styles.telegramSection}>
        <h2 className={styles.sectionTitle}>Подпишитесь на мой Telegram</h2>
        <p className={styles.telegramText}>
          Получайте ежедневные расклады, советы и эксклюзивные материалы в моём Telegram-канале
        </p>
        <a 
          href="https://t.me/tarot_vlad" 
          className={styles.telegramButton}
          target="_blank"
          rel="noopener noreferrer"
        >
          Подписаться на Telegram
        </a>
      </section>
    </main>
  );
}

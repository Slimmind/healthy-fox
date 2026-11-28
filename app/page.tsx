import Image from 'next/image';
import Link from 'next/link';

import logoImg from '@/assets/logo.png';
import { ROUTES } from '@/constants/routes';

import { PlateCard } from './components/plate-card';
import { WaterCard } from './components/water-card';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.panel}>
          <div className={styles['panel-bg']} aria-hidden="true" />
          <div className={styles.fox}>
            <Image
              src={logoImg}
              alt="Логотип Healthy Fox — оранжевая лисичка"
              width={420}
              height={510}
              sizes="(min-width: 820px) 420px, 230px"
              priority
            />
          </div>
          <div className={styles.copy}>
            <h1 className={styles.wordmark}>
              <span>Healthy</span>
              <span>Fox</span>
            </h1>
            <p className={styles.lead}>
              Собирай тарелку по правилу Гарварда, считай воду и веди дневник
              питания.
            </p>
            <div className={styles.actions}>
              <Link
                className={`${styles.btn} ${styles['btn-fox']}`}
                href={ROUTES.HARVARD_PLATE}
              >
                Собрать тарелку
              </Link>
              <Link
                className={`${styles.btn} ${styles['btn-line']}`}
                href={ROUTES.KNOWLEDGE_BASE}
              >
                Читать базу знаний
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.tools}>
        <h2 className={styles.title}>Что есть в Healthy Fox</h2>
        <p className={styles.sub}>
          Пять инструментов для здорового питания. Каждый работает отдельно.
        </p>

        <div className={styles.bento}>
          <article className={`${styles.card} ${styles['c-plate']}`}>
            <h3>Тарелочька</h3>
            <p>
              Половина тарелки — овощи и фрукты, четверть — белок, четверть —
              цельные злаки. Нажми на часть, чтобы узнать больше.
            </p>
            <PlateCard />
            <Link className={styles.more} href={ROUTES.HARVARD_PLATE}>
              Собрать свою тарелку
            </Link>
          </article>

          <article className={`${styles.card} ${styles['c-water']}`}>
            <h3>Водичька</h3>
            <WaterCard />
            <Link className={styles.more} href={ROUTES.WATER_TRACKER}>
              Открыть трекер воды
            </Link>
          </article>

          <article className={`${styles.card} ${styles['c-diary']}`}>
            <h3>Дневник питания</h3>
            <p>
              Записывай завтрак, обед и ужин и следи, сколько калорий осталось
              до нормы.
            </p>
            <Link className={styles.more} href={ROUTES.FOOD_DIARY}>
              Открыть дневник
            </Link>
          </article>

          <article className={`${styles.card} ${styles['c-recipes']}`}>
            <h3>Здоровые рецепты</h3>
            <p>
              Блюда, которые легко уложить в правило тарелки. Готовятся за 30
              минут.
            </p>
            <Link className={styles.more} href={ROUTES.HEALTHY_RECIPES}>
              Выбрать рецепт
            </Link>
          </article>

          <article className={`${styles.card} ${styles['c-kb']}`}>
            <h3>База знаний</h3>
            <p>
              Статьи о питании. После входа можно писать и сохранять собственные
              заметки.
            </p>
            <Link className={styles.more} href={ROUTES.KNOWLEDGE_BASE}>
              Открыть статьи
            </Link>
          </article>
        </div>
      </section>
    </div>
  );
}

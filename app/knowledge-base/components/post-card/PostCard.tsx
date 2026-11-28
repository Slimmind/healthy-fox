'use client';

import type { Timestamp } from 'firebase/firestore';

import type { Post } from '@/app/knowledge-base/knowledge-base.types';
import Button from '@/components/button';

import styles from './post-card.module.css';

type Props = {
  post: Post;
  isAdmin: boolean;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

const stripMarkdown = (text: string): string =>
  text
    .replace(/#{1,6}\s+/g, '')
    .replace(/\*{1,2}([^*]+)\*{1,2}/g, '$1')
    .replace(/_{1,2}([^_]+)_{1,2}/g, '$1')
    .replace(/~~([^~]+)~~/g, '$1')
    .replace(/`{1,3}[^`]*`{1,3}/gs, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^>\s+/gm, '')
    .replace(/\n+/g, ' ')
    .trim();

const formatDate = (ts: Timestamp | null): string => {
  if (!ts) return '';
  return ts.toDate().toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export default function PostCard({
  post,
  isAdmin,
  onView,
  onEdit,
  onDelete,
}: Props) {
  const excerpt = stripMarkdown(post.content).slice(0, 150);
  const hasMore = post.content.length > 150;
  const date = formatDate(post.createdAt);

  return (
    <article className={styles.card}>
      <button type="button" className={styles.cardBody} onClick={onView}>
        <h3 className={styles.title}>{post.title}</h3>
        {excerpt && (
          <p className={styles.excerpt}>
            {excerpt}
            {hasMore ? '…' : ''}
          </p>
        )}
      </button>
      <div className={styles.footer}>
        {date && <time className={styles.date}>{date}</time>}
        {isAdmin && (
          <div className={styles.actions}>
            <Button mod="bordered" onClick={onEdit}>
              Изменить
            </Button>
            <button
              type="button"
              className={styles.deleteBtn}
              onClick={onDelete}
            >
              Удалить
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

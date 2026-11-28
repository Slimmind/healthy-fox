'use client';

import type { Timestamp } from 'firebase/firestore';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import type { Post } from '@/app/knowledge-base/knowledge-base.types';
import Button from '@/components/button';

import styles from './post-view.module.css';

type Props = {
  post: Post;
  isAdmin: boolean;
  isLoading: boolean;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

const formatDate = (ts: Timestamp | null): string => {
  if (!ts) return '';
  return ts.toDate().toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export default function PostView({
  post,
  isAdmin,
  isLoading,
  onBack,
  onEdit,
  onDelete,
}: Props) {
  const date = formatDate(post.updatedAt ?? post.createdAt);

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <Button mod="bordered" onClick={onBack} disabled={isLoading}>
          ← Назад
        </Button>
        {isAdmin && (
          <div className={styles.toolbarActions}>
            <Button onClick={onEdit} disabled={isLoading}>
              Редактировать
            </Button>
            <button
              type="button"
              className={styles.deleteBtn}
              onClick={onDelete}
              disabled={isLoading}
            >
              Удалить
            </button>
          </div>
        )}
      </div>

      <article className={styles.article}>
        <header className={styles.articleHeader}>
          <h1 className={styles.title}>{post.title}</h1>
          {date && <time className={styles.date}>{date}</time>}
        </header>

        <div className={styles.content}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>
      </article>
    </div>
  );
}

'use client';

import type { Post } from '@/app/knowledge-base/knowledge-base.types';
import Button from '@/components/button';

import PostCard from '../post-card';

import styles from './post-list.module.css';

type Props = {
  posts: Post[];
  isAdmin: boolean;
  isLoading: boolean;
  onCreate: () => void;
  onView: (post: Post) => void;
  onEdit: (post: Post) => void;
  onDelete: (id: string) => void;
};

export default function PostList({
  posts,
  isAdmin,
  isLoading,
  onCreate,
  onView,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.heading}>База знаний</h1>
        {isAdmin && (
          <Button onClick={onCreate} disabled={isLoading}>
            + Новый пост
          </Button>
        )}
      </div>

      {isLoading && posts.length === 0 && (
        <p className={styles.message}>Загрузка…</p>
      )}

      {!isLoading && posts.length === 0 && (
        <p className={styles.message}>Постов пока нет. Создайте первый!</p>
      )}

      {posts.length > 0 && (
        <ul className={styles.grid}>
          {posts.map((post) => (
            <li key={post.id}>
              <PostCard
                post={post}
                isAdmin={isAdmin}
                onView={() => onView(post)}
                onEdit={() => onEdit(post)}
                onDelete={() => onDelete(post.id)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

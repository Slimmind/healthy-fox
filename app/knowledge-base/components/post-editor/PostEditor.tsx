'use client';

import '@uiw/react-md-editor/markdown-editor.css';
import '@uiw/react-markdown-preview/markdown.css';

import dynamic from 'next/dynamic';
import { useState } from 'react';

import type { Post } from '@/app/knowledge-base/knowledge-base.types';
import Button from '@/components/button';
import { useColorMode } from '@/hooks/use-color-mode';

import styles from './post-editor.module.css';

const MDEditor = dynamic(() => import('@uiw/react-md-editor'), {
  ssr: false,
  loading: () => (
    <div className={styles.editorPlaceholder}>Загрузка редактора…</div>
  ),
});

type Props = {
  post: Post | null;
  isLoading: boolean;
  onSave: (title: string, content: string) => void;
  onCancel: () => void;
};

export default function PostEditor({
  post,
  isLoading,
  onSave,
  onCancel,
}: Props) {
  const [title, setTitle] = useState(post?.title ?? '');
  const [content, setContent] = useState(post?.content ?? '');
  const colorMode = useColorMode();

  const isEdit = post !== null;
  const canSave = title.trim().length > 0 && !isLoading;

  const handleSave = () => {
    if (!canSave) return;
    onSave(title.trim(), content);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.heading}>
          {isEdit ? 'Редактировать пост' : 'Новый пост'}
        </h2>
      </div>

      <input
        className={styles.titleInput}
        type="text"
        placeholder="Заголовок поста"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={isLoading}
        maxLength={200}
      />

      <div className={styles.editorWrap} data-color-mode={colorMode}>
        <MDEditor
          value={content}
          onChange={(val) => setContent(val ?? '')}
          height={480}
        />
      </div>

      <div className={styles.actions}>
        <Button onClick={handleSave} disabled={!canSave}>
          {isLoading ? 'Сохранение…' : 'Сохранить'}
        </Button>
        <Button mod="bordered" onClick={onCancel} disabled={isLoading}>
          Отмена
        </Button>
      </div>
    </div>
  );
}

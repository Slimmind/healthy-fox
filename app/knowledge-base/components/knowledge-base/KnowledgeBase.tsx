'use client';

import { useEffect, useState } from 'react';

import type { Post } from '@/app/knowledge-base/knowledge-base.types';
import { useIsAdmin } from '@/store/auth';
import {
  usePostsActions,
  usePostsError,
  usePostsList,
  usePostsLoading,
} from '@/store/posts';

import PostEditor from '../post-editor';
import PostList from '../post-list';
import PostView from '../post-view';

import styles from './knowledge-base.module.css';

type View = 'list' | 'view' | 'editor';

export default function KnowledgeBase() {
  const [view, setView] = useState<View>('list');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const isAdmin = useIsAdmin();

  const posts = usePostsList();
  const isLoading = usePostsLoading();
  const error = usePostsError();
  const { fetchPosts, createPost, updatePost, deletePost } = usePostsActions();

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  useEffect(() => {
    if (!isAdmin && view === 'editor') {
      setView(selectedPost ? 'view' : 'list');
    }
  }, [isAdmin, view, selectedPost]);

  const handleCreate = () => {
    if (!isAdmin) return;
    setSelectedPost(null);
    setView('editor');
  };

  const handleView = (post: Post) => {
    setSelectedPost(post);
    setView('view');
  };

  const handleEdit = (post: Post) => {
    if (!isAdmin) return;
    setSelectedPost(post);
    setView('editor');
  };

  const handleDelete = async (postId: string) => {
    if (!isAdmin) return;
    if (!window.confirm('Удалить этот пост?')) return;
    await deletePost(postId);
    if (selectedPost?.id === postId) {
      setSelectedPost(null);
      setView('list');
    }
  };

  const handleSave = async (title: string, content: string) => {
    if (selectedPost) {
      await updatePost(selectedPost.id, title, content);
      setSelectedPost((prev) => (prev ? { ...prev, title, content } : null));
      setView('view');
    } else {
      await createPost(title, content);
      setView('list');
    }
  };

  if (view === 'editor' && isAdmin) {
    return (
      <PostEditor
        post={selectedPost}
        isLoading={isLoading}
        onSave={handleSave}
        onCancel={() => setView(selectedPost ? 'view' : 'list')}
      />
    );
  }

  if (view === 'view' && selectedPost) {
    return (
      <PostView
        post={selectedPost}
        isAdmin={isAdmin}
        isLoading={isLoading}
        onBack={() => {
          setSelectedPost(null);
          setView('list');
        }}
        onEdit={() => handleEdit(selectedPost)}
        onDelete={() => handleDelete(selectedPost.id)}
      />
    );
  }

  return (
    <div className={styles.container}>
      {error && <p className={styles.error}>{error}</p>}
      <PostList
        posts={posts}
        isAdmin={isAdmin}
        isLoading={isLoading}
        onCreate={handleCreate}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

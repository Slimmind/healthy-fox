import { create } from 'zustand';

import * as postsService from '@/app/knowledge-base/knowledge-base.service';
import type { Post } from '@/app/knowledge-base/knowledge-base.types';

interface PostsStoreState {
  posts: Post[];
  isLoading: boolean;
  error: string | null;
}

interface PostsStoreActions {
  fetchPosts: () => Promise<void>;
  createPost: (title: string, content: string) => Promise<void>;
  updatePost: (id: string, title: string, content: string) => Promise<void>;
  deletePost: (id: string) => Promise<void>;
}

export type PostsStore = PostsStoreState & PostsStoreActions;

export const usePostsStore = create<PostsStore>()((set) => ({
  posts: [],
  isLoading: false,
  error: null,

  fetchPosts: async () => {
    set({ isLoading: true, error: null });
    try {
      const posts = await postsService.getPosts();
      set({ posts, isLoading: false });
    } catch {
      set({ isLoading: false, error: 'Не удалось загрузить посты' });
    }
  },

  createPost: async (title, content) => {
    set({ isLoading: true, error: null });
    try {
      const id = await postsService.createPost({ title, content });
      const newPost: Post = {
        id,
        title,
        content,
        createdAt: null,
        updatedAt: null,
      };
      set((state) => ({
        posts: [newPost, ...state.posts],
        isLoading: false,
      }));
    } catch {
      set({ isLoading: false, error: 'Не удалось создать пост' });
    }
  },

  updatePost: async (id, title, content) => {
    set({ isLoading: true, error: null });
    try {
      await postsService.updatePost(id, { title, content });
      set((state) => ({
        posts: state.posts.map((p) =>
          p.id === id ? { ...p, title, content } : p
        ),
        isLoading: false,
      }));
    } catch {
      set({ isLoading: false, error: 'Не удалось обновить пост' });
    }
  },

  deletePost: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await postsService.deletePost(id);
      set((state) => ({
        posts: state.posts.filter((p) => p.id !== id),
        isLoading: false,
      }));
    } catch {
      set({ isLoading: false, error: 'Не удалось удалить пост' });
    }
  },
}));

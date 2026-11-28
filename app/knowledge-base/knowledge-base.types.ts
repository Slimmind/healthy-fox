import type { Timestamp } from 'firebase/firestore';

export type Post = {
  id: string;
  title: string;
  content: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
};

export type PostInput = Pick<Post, 'title' | 'content'>;

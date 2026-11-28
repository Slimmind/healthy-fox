import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';

import { db } from '@/utils/firebaseConfig';

import type { Post, PostInput } from './knowledge-base.types';

const COLLECTION = 'posts';

export const getPosts = async (): Promise<Post[]> => {
  const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<Post, 'id'>),
  }));
};

export const createPost = async (data: PostInput): Promise<string> => {
  const ref = await addDoc(collection(db, COLLECTION), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
};

export const updatePost = async (
  id: string,
  data: Partial<PostInput>
): Promise<void> => {
  const ref = doc(db, COLLECTION, id);
  await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
};

export const deletePost = async (id: string): Promise<void> => {
  await deleteDoc(doc(db, COLLECTION, id));
};

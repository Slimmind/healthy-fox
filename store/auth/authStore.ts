import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import { create } from 'zustand';

import { auth } from '@/utils/firebaseConfig';

interface AuthState {
  user: User | null;
  isAuthLoading: boolean;
  authError: string | null;
  isLoginOpen: boolean;
}

interface AuthActions {
  initialize: () => () => void;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
  openLoginModal: () => void;
  closeLoginModal: () => void;
}

export type AuthStore = AuthState & AuthActions;

const getErrorMessage = (code: string): string => {
  switch (code) {
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Неверный email или пароль';
    case 'auth/user-not-found':
      return 'Пользователь не найден';
    case 'auth/invalid-email':
      return 'Некорректный email';
    case 'auth/too-many-requests':
      return 'Слишком много попыток. Попробуйте позже';
    default:
      return 'Ошибка входа';
  }
};

export const useAuthStore = create<AuthStore>()((set) => ({
  user: null,
  isAuthLoading: true,
  authError: null,
  isLoginOpen: false,

  initialize: () => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      set((state) => ({
        user,
        isAuthLoading: false,
        isLoginOpen: user ? false : state.isLoginOpen,
      }));
    });
    return unsubscribe;
  },

  signIn: async (email, password) => {
    set({ isAuthLoading: true, authError: null });
    try {
      await signInWithEmailAndPassword(auth, email, password);
      set({ isAuthLoading: false });
    } catch (e: unknown) {
      const code = (e as { code?: string }).code ?? '';
      set({ isAuthLoading: false, authError: getErrorMessage(code) });
    }
  },

  signOut: async () => {
    await firebaseSignOut(auth);
    set({ user: null });
  },

  clearError: () => set({ authError: null }),

  openLoginModal: () => set({ isLoginOpen: true, authError: null }),
  closeLoginModal: () => set({ isLoginOpen: false, authError: null }),
}));

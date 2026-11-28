import { useAuthStore, type AuthStore } from './authStore';

const selectUser = (state: AuthStore) => state.user;
const selectIsAuthLoading = (state: AuthStore) => state.isAuthLoading;
const selectAuthError = (state: AuthStore) => state.authError;
const selectIsLoginOpen = (state: AuthStore) => state.isLoginOpen;
const selectInitialize = (state: AuthStore) => state.initialize;
const selectSignIn = (state: AuthStore) => state.signIn;
const selectSignOut = (state: AuthStore) => state.signOut;
const selectClearError = (state: AuthStore) => state.clearError;
const selectOpenLoginModal = (state: AuthStore) => state.openLoginModal;
const selectCloseLoginModal = (state: AuthStore) => state.closeLoginModal;

export const useAuthUser = () => useAuthStore(selectUser);
export const useAuthIsLoading = () => useAuthStore(selectIsAuthLoading);
export const useAuthError = () => useAuthStore(selectAuthError);
export const useIsLoginOpen = () => useAuthStore(selectIsLoginOpen);
export const useInitializeAuth = () => useAuthStore(selectInitialize);
export const useSignIn = () => useAuthStore(selectSignIn);
export const useSignOut = () => useAuthStore(selectSignOut);
export const useClearAuthError = () => useAuthStore(selectClearError);
export const useOpenLoginModal = () => useAuthStore(selectOpenLoginModal);
export const useCloseLoginModal = () => useAuthStore(selectCloseLoginModal);

export const useIsAdmin = () => {
  const user = useAuthUser();
  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
  return Boolean(user && adminEmail && user.email === adminEmail);
};

export const useAuthActions = () => ({
  initialize: useInitializeAuth(),
  signIn: useSignIn(),
  signOut: useSignOut(),
  clearError: useClearAuthError(),
  openLoginModal: useOpenLoginModal(),
  closeLoginModal: useCloseLoginModal(),
});

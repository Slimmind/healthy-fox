'use client';

import { useState } from 'react';

import Button from '@/components/button';
import {
  useAuthError,
  useAuthIsLoading,
  useClearAuthError,
  useSignIn,
} from '@/store/auth';

import styles from './login-form.module.css';

type Props = {
  onClose: () => void;
};

export default function LoginForm({ onClose }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const signIn = useSignIn();
  const isLoading = useAuthIsLoading();
  const error = useAuthError();
  const clearError = useClearAuthError();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await signIn(email, password);
  };

  const handleClose = () => {
    clearError();
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.title}>Вход для администратора</h2>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.label}>
            Email
            <input
              className={styles.input}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              disabled={isLoading}
              required
            />
          </label>

          <label className={styles.label}>
            Пароль
            <input
              className={styles.input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              disabled={isLoading}
              required
            />
          </label>

          {error && <p className={styles.error}>{error}</p>}

          <div className={styles.actions}>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Вход…' : 'Войти'}
            </Button>
            <Button
              mod="bordered"
              type="button"
              onClick={handleClose}
              disabled={isLoading}
            >
              Отмена
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

import AuthButton from '../auth-button';
import MainNav from '../main-nav';
import SiteLogo from '../site-logo';
import ThemeToggle from '../theme-toggle';

import styles from './header.module.css';

export const Header = () => {
  return (
    <header className={styles.header}>
      <SiteLogo />
      <MainNav />
      <ThemeToggle />
      <AuthButton />
    </header>
  );
};

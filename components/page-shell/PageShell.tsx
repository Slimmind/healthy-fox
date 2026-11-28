import clsx from 'clsx';
import { PropsWithChildren } from 'react';

import styles from './page-shell.module.css';

type PageShellProps = PropsWithChildren<{
  title: string;
  lead?: string;
  narrow?: boolean;
}>;

export const PageShell = ({
  title,
  lead,
  narrow,
  children,
}: PageShellProps) => (
  <div className={clsx(styles.shell, { [styles['shell--narrow']]: narrow })}>
    <header className={styles.header}>
      <h1 className={styles.title}>{title}</h1>
      {lead && <p className={styles.lead}>{lead}</p>}
    </header>
    {children}
  </div>
);

import { useSyncExternalStore } from 'react';

type ColorMode = 'light' | 'dark';

const getSnapshot = (): ColorMode =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

const getServerSnapshot = (): ColorMode => 'dark';

// The theme is stored in <html data-theme>. Watching that attribute keeps
// third-party widgets (like the markdown editor) in sync with the toggle.
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  return () => observer.disconnect();
};

export const useColorMode = (): ColorMode =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

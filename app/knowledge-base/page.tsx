import type { Metadata } from 'next';

import KnowledgeBase from './components/knowledge-base';

export const metadata: Metadata = {
  title: 'База знаний',
  description: 'Статьи и материалы о здоровом питании.',
};

export default function KnowledgeBasePage() {
  return <KnowledgeBase />;
}

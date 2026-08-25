import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Baba — A Celebration',
  description: 'A celebration of the life Faiyzaul Haque Siddique has built.',
};

export default function CelebrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

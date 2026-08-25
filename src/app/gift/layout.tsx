import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'A Gift for Baba',
  description: 'From Hasan, Faiyza & Danish — with love.',
};

export default function GiftLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

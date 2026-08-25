import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'One More Thing — Baba',
  description: 'A message from Hasan, Faiyza & Danish.',
};

export default function OneMoreThingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Skillentia AI Tutor | IELTS prep with AI coaching and evaluation',
  description:
    'Standalone marketing landing page for Skillentia AI Tutor — AI-powered IELTS preparation across Speaking, Listening, Reading, and Writing.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

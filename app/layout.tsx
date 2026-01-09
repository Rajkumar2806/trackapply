import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TrackApply - Never Lose Track of Your Job Applications',
  description: 'Track your job applications with resume version locking, job description snapshots, and follow-up management.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

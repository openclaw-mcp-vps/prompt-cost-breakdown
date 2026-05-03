import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Cost Breakdown — Track AI Prompt Costs Per Project',
  description: 'Middleware that logs all LLM API calls with project tags and generates cost breakdowns for AI product developers and agencies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ca5afcc8-7967-4dd5-b9c7-b09fefdc4ef4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SubScan – Find Unused Features in Paid Subscriptions',
  description: 'Connect your SaaS tools, identify unused features, and get automated downgrade recommendations to cut software waste.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3eda1e32-cc0f-4985-bddd-348db857e94e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

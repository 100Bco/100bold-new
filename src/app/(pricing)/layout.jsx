import '@/styles/pricing.css'
import '@/styles/pricing-mock.css'

/* Root layout for the hidden pricing subdomains: same fonts and colors as 100bold.co, none of its nav, chat or analytics */
export const metadata = {
  robots: { index: false, follow: false, nocache: true },
  icons: { icon: '/100BOLD - OP3-02.png' },
}

export default function PricingLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800;900&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="pr-body">{children}</body>
    </html>
  )
}

export const metadata = {
  title: 'OBITO Panel',
  description: 'Reseller Panel',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

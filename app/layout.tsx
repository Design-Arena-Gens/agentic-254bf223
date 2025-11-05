export const metadata = {
  title: 'Iran GeoJSON Map',
  description: 'Interactive map of Iran with accurate GeoJSON boundaries',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}

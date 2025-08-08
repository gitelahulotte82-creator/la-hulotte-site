export const metadata = {
  title: "La Hulotte — Gîte à Reyniès",
  description: "Gîte à Reyniès — réservez en direct",
}

import "./../styles/globals.css"

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}

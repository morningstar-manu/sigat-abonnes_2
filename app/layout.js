import "./globals.css";

export const metadata = {
  title: "SIGAT — Gestion des Abonnés Télécoms",
  description:
    "Système Intégré de Gestion des Abonnés Télécoms — Police Nationale, République Centrafricaine",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}

import "./globals.css";

export const metadata = {
  title: "Coline & Julien — 4 septembre 2027",
  description:
    "Coline et Julien vous invitent à célébrer leur mariage le samedi 4 septembre 2027.",
};

export const viewport = { themeColor: "#e2ece9" };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

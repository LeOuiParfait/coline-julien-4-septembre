import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://coline-julien.leouiparfait.com"),
  title: "Coline & Julien — 4 septembre 2027",
  description: "On se marie !",
  openGraph: {
    title: "Coline & Julien — 4 septembre 2027",
    description: "On se marie !",
    url: "https://coline-julien.leouiparfait.com",
    siteName: "Mariage de Coline & Julien",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Coline et Julien, main dans la main dans une allée aux couleurs de l'automne",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coline & Julien — 4 septembre 2027",
    description: "On se marie !",
    images: ["/assets/og-image.jpg"],
  },
};

export const viewport = { themeColor: "#e2ece9" };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

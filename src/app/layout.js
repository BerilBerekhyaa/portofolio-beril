import "./globals.css";

export const metadata = {
  title: "Beril Berekhya | AI Engineer & Full-Stack Developer",
  description: "1st Summa Cum Laude Informatics Graduate from ITENAS. Bridging advanced Artificial Intelligence with robust Web Development.",
  openGraph: {
    title: "Beril Berekhya | Portfolio",
    description: "Explore the engineering portfolio of Beril Berekhya. Featuring AI models, computer vision APIs, and full-stack web applications.",
    url: "https://beril-portfolio.vercel.app",
    siteName: "Beril Berekhya Portfolio",
    images: [
      {
        url: "/profil.png",
        width: 800,
        height: 800,
        alt: "Beril Berekhya Profile",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
   title: "Catering Enak & Terjangkau - Catering Nusantara | Jakarta & Sekitarnya",
   description: "Layanan catering rumahan terpercaya untuk acara kantor, arisan, tasyakuran, dan meeting. Harga terjangkau, rasa konsisten, dan selalu tepat waktu. Pesan sekarang via WhatsApp!",
   keywords: "catering jakarta, catering murah, catering rumahan, catering kantor, catering arisan, catering tasyakuran, nasi kotak jakarta, catering harian",
   authors: [{ name: "Catering Nusantara" }],
   openGraph: {
      title: "Catering Enak & Terjangkau untuk Semua Acara",
      description: "Pesan catering rumahan dengan harga terjangkau. Cocok untuk kantor, arisan, tasyakuran. Order via WhatsApp!",
      type: "website",
      locale: "id_ID",
   },
   robots: {
      index: true,
      follow: true,
   },
   viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <html lang="id">
         <body className="antialiased bg-white text-gray-900">
            {children}
         </body>
      </html>
   );
}

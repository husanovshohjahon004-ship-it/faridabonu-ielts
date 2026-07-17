import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Faridabonu Husanboyeva | IELTS Mentor & Shaxsiy Rivojlanish Plani",
  description: "IELTS 8.5 ko'rsatkichli mentor Faridabonu Husanboyevadan 2 yillik professional tajribaga ega o'quv dasturi. Biz bilan maqsadli ballingizga tizimli SaaS metodologiyasi orqali tezkor erishing.",
  keywords: "IELTS, IELTS O'zbekiston, Faridabonu Husanboyeva, IELTS mentor, IELTS 8.5, IELTS online, ingliz tili darslari",
  authors: [{ name: "Faridabonu Husanboyeva" }],
  openGraph: {
    title: "Faridabonu Husanboyeva | IELTS Mentor",
    description: "Sizning shaxsiy IELTS muvaffaqiyat yo'l-yo'riqingiz. 2 yillik tajriba, 300+ muvaffaqiyatli talaba.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body>
        <Navbar />
        <main style={{ flex: '1 0 auto' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}


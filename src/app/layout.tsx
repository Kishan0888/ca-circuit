import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";

const anek = localFont({
  src: "./fonts/anek-latin.woff2",
  variable: "--font-anek",
  weight: "100 800",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The Consortium: business opportunities for CAs and companies",
    template: "%s | The Consortium",
  },
  description:
    "Connect, collaborate and grow on one network. Chartered Accountants and companies across India share opportunities and find what they need.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anek.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}

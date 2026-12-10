import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { contact } from "@/content/contact";
import "./globals.css";

const siteName = "RootByYash";
const title = "RootByYash | Cybersecurity Portfolio";
const description =
  "Personal cybersecurity portfolio of Yash Pagar, a Computer Engineering student exploring ethical hacking, penetration testing and security research.";
const localPreview = process.env.ROOTBYYASH_LOCAL_PREVIEW === "1";

export const metadata: Metadata = {
  metadataBase: new URL(contact.website),
  applicationName: siteName,
  authors: [{ name: contact.name }],
  title,
  description,
  ...(localPreview && { robots: { index: false, follow: false } }),
  openGraph: { siteName, title, description, type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col">
        <Header />
        {localPreview && (
          <p className="border-b border-border bg-surface px-4 py-2 text-center text-sm font-medium text-warning">
            Local preview · Fictional demonstration content
          </p>
        )}
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto grid w-full max-w-7xl flex-1 place-items-center px-4 py-10 sm:px-6 lg:px-8"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

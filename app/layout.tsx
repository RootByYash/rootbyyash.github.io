import type { Metadata } from "next";
import "./globals.css";

const siteName = "RootByYash";
const title = "RootByYash | Cybersecurity Portfolio";
const description =
  "Personal cybersecurity portfolio of Yash Pagar, a Computer Engineering student exploring ethical hacking, penetration testing and security research.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rootbyyash.github.io"),
  applicationName: siteName,
  authors: [{ name: "Yash Pagar" }],
  title,
  description,
  openGraph: { siteName, title, description, type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto grid min-h-dvh w-full max-w-5xl place-items-center px-4 py-10 sm:px-8">
          {children}
        </main>
      </body>
    </html>
  );
}

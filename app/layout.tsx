import "../styles/globals.css";
import { ReactNode } from "react";
import Link from "next/link";

export const metadata = { title: "CEO of You — Personal Demo", description: "Sleek dashboard with charts and your photo." };

export default function RootLayout({ children }: { children: ReactNode }){
  return (
    <html lang="en">
      <body>
        <nav className="sticky top-0 z-50 backdrop-blur bg-black/30 border-b border-white/10">
          <div className="container-xxl flex items-center justify-between py-3">
            <Link href="/" className="text-lg font-semibold tracking-tight">CEO<span className="text-brand">•</span>YOU</Link>
            <div className="flex gap-2">
              <Link href="/" className="btn">Dashboard</Link>
            </div>
          </div>
        </nav>
        <main className="container-xxl py-6">{children}</main>
      </body>
    </html>
  );
}

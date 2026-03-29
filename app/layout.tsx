import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bilforsikring Portal",
  description: "Starterpakke til bilforsikrings-sammenligning"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="da">
      <body>
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-lg font-bold">Bilforsikring Portal</Link>
            <nav className="flex items-center gap-5 text-sm text-slate-600">
              <Link href="/bilforsikring">Beregn pris</Link>
              <Link href="/admin/login">Admin</Link>
            </nav>
          </div>
        </header>
        <div className="mx-auto max-w-6xl px-6 py-10">{children}</div>
      </body>
    </html>
  );
}


import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TravelOS | Global Tourism Intelligence",
  description:
    "Discover emerging destinations, tourism trends and global travel opportunities with TravelOS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <a href="/" className="brand">
            <span className="brand-icon">T</span>
            <span>TRAVELOS</span>
          </a>

          <nav>
            <a href="/">Dashboard</a>
            <a href="/destinations">Destinations</a>
            <a href="/insights">Insights</a>
            <a href="/about">About</a>
          </nav>

          <a href="/" className="header-button">
            Explore World →
          </a>
        </header>

        <main>{children}</main>

        <footer className="site-footer">
          <div className="brand">TRAVELOS</div>
          <p>Global Tourism Intelligence Platform</p>
          <p>© 2026 TravelOS. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}

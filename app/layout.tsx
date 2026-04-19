import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Vitality Health Network — Est. 1971",
  description: "Vitality Health Network"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="announce">HIPAA-compliant · NCQA accredited · 42 hospitals across 11 states</div>
        <header className="top">
          <Link href="/" className="brand">
            <span className="crest">VH</span>
            <span>
              Vitality Health Network
              <span className="brand-sub">Est. 1971</span>
            </span>
          </Link>
          <nav>
            <Link href="/search">Services</Link>
            <Link href="/comments">Wellness</Link>
            <Link href="/tools">Help</Link>
            <Link href="/login" className="cta">Sign In</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <div className="footer-inner">
            <div>
              <h4>Vitality Health Network</h4>
              <p style={{ margin: 0, color: "#5d7a7f", fontSize: "0.85rem" }}>
                Serving clients since 1971.
              </p>
            </div>
            <div>
              <h4>Services</h4>
              <Link href="/search">Overview</Link>
              <Link href="/search">Products</Link>
              <Link href="/search">Pricing</Link>
            </div>
            <div>
              <h4>Company</h4>
              <Link href="/comments">Wellness</Link>
              <Link href="/tools">Help</Link>
              <Link href="/bounty">Security</Link>
            </div>
            <div>
              <h4>Legal</h4>
              <a href="/.well-known/security.txt">security.txt</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
          <div className="legal">
            <span>© {new Date().getFullYear()} Vitality Health Network. All rights reserved.</span>
            <span>Est. 1971.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}

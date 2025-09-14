import Link from 'next/link';
import './Header.css';

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-container">
        <div className="header-content">
          {/* Logo/Brand */}
          <div className="brand">
            <Link href="/" className="brand-link">
              <h1 className="brand-title">MonBlog</h1>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="nav">
            <ul className="nav-list">
              <li>
                <Link href="/" className="nav-link">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/posts" className="nav-link">
                Cas d'usage
                </Link>
              </li>
              <li>
                <Link href="/about" className="nav-link">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="nav-link">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          {/* CTA Button */}
          <div className="header-cta">
            <Link href="/admin" className="admin-btn">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

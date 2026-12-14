import { useRef } from 'react';
import useScrollReveals from './useScrollReveals';
import Header from './Header';
import Footer from './Footer';
import './layout.css';

export default function SiteLayout({ children }) {
  const mainRef = useRef(null);
  useScrollReveals(mainRef);

  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main ref={mainRef} id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

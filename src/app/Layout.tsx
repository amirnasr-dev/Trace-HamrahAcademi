import { Link, Outlet } from "@tanstack/react-router";
import { useRef, useState, type MouseEvent } from "react";

export function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  }

  function handleNavigation(event: MouseEvent<HTMLAnchorElement>) {
    if (
      !isMenuOpen ||
      !menuButtonRef.current?.getClientRects().length ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    ) {
      return;
    }

    closeMenu();
  }

  return (
    <>
      <a className="skip-link" href="#content">
        پرش به محتوا
      </a>
      <header>
        <div
          className="container bar"
          onBlur={(event) => {
            if (
              isMenuOpen &&
              !event.currentTarget.contains(event.relatedTarget)
            ) {
              setIsMenuOpen(false);
            }
          }}
          onKeyDown={(event) => {
            if (
              event.key === "Escape" &&
              isMenuOpen &&
              menuButtonRef.current?.getClientRects().length
            ) {
              event.preventDefault();
              closeMenu();
            }
          }}
        >
          <Link className="brand" to="/" onClick={handleNavigation}>
            معرفی تیم
          </Link>
          <button
            className="nav-toggle"
            type="button"
            ref={menuButtonRef}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            منو
          </button>
          <nav
            id="primary-navigation"
            className="site-nav"
            aria-label="منوی اصلی"
          >
            <Link
              to="/"
              activeOptions={{ exact: true }}
              onClick={handleNavigation}
            >
              خانه
            </Link>
            <Link to="/team" onClick={handleNavigation}>
              اعضا
            </Link>
            <Link to="/projects" onClick={handleNavigation}>
              پروژه‌ها
            </Link>
            <Link to="/blog" onClick={handleNavigation}>
              وبلاگ
            </Link>
          </nav>
        </div>
      </header>
      <main className="container" id="content" tabIndex={-1}>
        <Outlet />
      </main>
      <footer>
        <div className="container">
          <Link to="/team">فهرست اعضای تیم</Link>
        </div>
      </footer>
    </>
  );
}

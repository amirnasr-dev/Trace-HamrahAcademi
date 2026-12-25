import { EnvelopeSimpleIcon, ListIcon, XIcon } from "@phosphor-icons/react";
import { Link, Outlet, useLocation, useRouter } from "@tanstack/react-router";
import { useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { members } from "../data/members";
import { team } from "../data/team";
import { ThemeToggle } from "../ui/ThemeToggle";

export function Layout() {
  const router = useRouter();
  const onHomePage = useLocation({ select: (location) => location.pathname === "/" });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    function updatePage(moveFocus: boolean, hash = "") {
      const content = contentRef.current;
      const heading = content?.querySelector("h1");
      const title = heading?.textContent?.trim() || team.name;
      document.title = title === team.name ? title : `${title} | ${team.name}`;

      if (moveFocus) {
        const anchor = hash ? document.getElementById(hash) : null;
        const target = content?.contains(anchor) ? anchor : heading ?? content;
        if (target) {
          if (target.tabIndex < 0 && !target.hasAttribute("tabindex")) {
            target.tabIndex = -1;
          }
          target.focus({ preventScroll: true });
        }
      }
    }

    updatePage(false);
    return router.subscribe("onRendered", ({ fromLocation, pathChanged, toLocation }) => {
      updatePage(Boolean(fromLocation && pathChanged), toLocation.hash);
    });
  }, [router]);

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

  function contactLink(mobile: boolean) {
    const props = {
      className: mobile ? "nav-contact" : "action action-outline header-contact",
      onClick: handleNavigation,
      children: <>{!mobile && <EnvelopeSimpleIcon aria-hidden="true" />} تماس با اعضا</>,
    };
    // Native fragments can refocus the contact section even on repeat visits.
    return onHomePage
      ? <a href="#team-contact" {...props} />
      : <Link to="/" hash="team-contact" {...props} />;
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
            <span className="brand-mark" aria-hidden="true" />
            {team.name}
          </Link>
          <div className="mobile-theme"><ThemeToggle /></div>
          <button
            className="nav-toggle"
            type="button"
            ref={menuButtonRef}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            aria-label="منو"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <XIcon aria-hidden="true" size={22} /> : <ListIcon aria-hidden="true" size={22} />}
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
            {contactLink(true)}
          </nav>
          <div className="header-actions">
            <ThemeToggle />
            {contactLink(false)}
          </div>
        </div>
      </header>
      <main className="container" id="content" tabIndex={-1} ref={contentRef}>
        <Outlet />
      </main>
      <footer>
        <div className="container site-footer">
          <strong>{team.name}</strong>
          <nav className="site-footer-links" aria-label="پیوندهای فوتر">
            <Link to="/team">فهرست اعضای تیم</Link>
            {members.map(({ id, name, contactEmail, isSample }) =>
              !isSample && contactEmail ? (
                <a key={id} href={`mailto:${contactEmail}`}>ایمیل {name}</a>
              ) : null,
            )}
            <a href={team.repoUrl}>مخزن GitHub</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

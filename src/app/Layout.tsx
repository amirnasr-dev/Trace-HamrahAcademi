import { BrandMark } from "../ui/BrandMark";
import { useLanguage } from "../i18n/messages";
import { localizeMember, localizeTeam } from "../i18n/content";
import { LanguageToggle } from "../ui/LanguageToggle";
import { EnvelopeSimpleIcon, ListIcon, XIcon } from "@phosphor-icons/react";
import { Link, Outlet, useLocation, useRouter } from "@tanstack/react-router";
import { useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { members } from "../data/members";
import { ThemeToggle } from "../ui/ThemeToggle";

export function Layout() {
  const router = useRouter();
  const { language, t } = useLanguage();
  const currentTeam = localizeTeam(language);
  const footerEmails = members.map((member) => localizeMember(member, language)).map(({ id, name, contactEmail, isSample }) =>
    !isSample && contactEmail ? (
      <a key={id} href={`mailto:${contactEmail}`}>{t.email} {name}</a>
    ) : null,
  );
  const onHomePage = useLocation({ select: (location) => location.pathname === "/" });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    function updateHeaderHeight() {
      if (header) {
        const height = header.getBoundingClientRect().height;
        document.documentElement.style.setProperty("--site-header-height", `${height}px`);
        document.documentElement.toggleAttribute("data-header-too-tall", height > window.innerHeight * 0.4);
      }
    }

    updateHeaderHeight();
    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(header);
    window.addEventListener("resize", updateHeaderHeight);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeaderHeight);
      document.documentElement.style.removeProperty("--site-header-height");
      document.documentElement.removeAttribute("data-header-too-tall");
    };
  }, []);

  useLayoutEffect(() => {
    function updatePage(moveFocus: boolean, hash = "") {
      const content = contentRef.current;
      const heading = content?.querySelector("h1");
      const title = heading?.textContent?.trim() || currentTeam.name;
      document.title = title === currentTeam.name ? title : `${title} | ${currentTeam.name}`;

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
  }, [router, currentTeam.name]);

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

  function contactLink() {
    const props = {
      className: "action action-outline header-contact",
      onClick: handleNavigation,
      children: <><EnvelopeSimpleIcon aria-hidden="true" weight="bold" /> <bdi>{t.contact}</bdi></>,
    };
    // Native fragments can refocus the contact section even on repeat visits.
    return onHomePage
      ? <a href="#team-contact" {...props} />
      : <Link to="/" hash="team-contact" {...props} />;
  }

  return (
    <>
      <a className="skip-link" href="#content">
        {t.skipContent}
      </a>
      <header dir="rtl" ref={headerRef}>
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
          <div className="brand-group">
            <Link className="brand" aria-label="Trace" to="/" onClick={handleNavigation}>
              <BrandMark />
              <bdi>Trace</bdi>
            </Link>
            <button
              className="nav-toggle"
              type="button"
              ref={menuButtonRef}
              aria-expanded={isMenuOpen}
              aria-controls="primary-navigation"
              aria-label={t.menu}
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? <XIcon aria-hidden="true" weight="bold" size={22} /> : <ListIcon aria-hidden="true" weight="bold" size={22} />}
            </button>
          </div>
          <nav
            id="primary-navigation"
            className="site-nav"
            aria-label={t.primaryNavigation}
          >
            <Link
              to="/"
              activeOptions={{ exact: true }}
              onClick={handleNavigation}
            >
              {t.home}
            </Link>
            <Link to="/team" onClick={handleNavigation}>
              {t.team}
            </Link>
            <Link to="/projects" onClick={handleNavigation}>
              {t.projects}
            </Link>
            <Link to="/blog" onClick={handleNavigation}>
              {t.blog}
            </Link>
          </nav>
          <div className="mobile-theme"><LanguageToggle /><ThemeToggle /></div>
          <div className="header-actions">
            <LanguageToggle />
            <ThemeToggle />
            {contactLink()}
          </div>
        </div>
      </header>
      <main className="container" id="content" tabIndex={-1} ref={contentRef}>
        <Outlet />
      </main>
      <footer>
        <div className="container site-footer">
          <div className="footer-identity">
            <Link className="brand footer-brand" aria-label="Trace" to="/">
              <BrandMark />
              <strong>Trace</strong>
            </Link>
          </div>
          <nav className="site-footer-links footer-links-desktop" aria-label={t.footerLinks}>
            <Link to="/team">{t.memberList}</Link>
            {footerEmails}
            <a href={currentTeam.repoUrl}>{t.repository}</a>
          </nav>
          <nav className="site-footer-links footer-links-mobile" aria-label={t.footerLinks}>
            <Link to="/team">{t.memberList}</Link>
            <a href={currentTeam.repoUrl}>{t.repository}</a>
            {footerEmails}
          </nav>
        </div>
      </footer>
    </>
  );
}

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


  useLayoutEffect(() => {
    const content = contentRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!content || reducedMotion.matches || !("IntersectionObserver" in window)) return;

    const animations = new Set<Animation>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        entry.target.removeAttribute("data-reveal-pending");
        if (reducedMotion.matches) return;
        const animation = entry.target.animate(
          [{ opacity: 0, transform: "translateY(36px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 450, delay: Math.min(index, 4) * 90, easing: "ease-out", fill: "backwards" },
        );
        animations.add(animation);
        animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
      });
    }, { threshold: 0.1 });

    let registered = new WeakSet<Element>();
    const observeTargets = () => {
      const startup = document.getElementById("startup-loading");
      if (startup && !startup.classList.contains("startup-ready")) return;
      const groups = ".home-intro, .home-section-heading, .home-contact, .project-detail-hero, .project-story > section, .resume-profile, .resume-section, .resume-contact, .project-filter, .team-tools, .member-card, .project-card, .post-card";
      const elements = groups + ", h1, h2, h3, p, a, button, input, select, img, li, form, [role=status]";
      content.querySelectorAll(elements).forEach((target) => {
        if (registered.has(target) || target.parentElement?.closest(groups)) return;
        if (!target.getClientRects().length) return;
        registered.add(target);
        target.setAttribute("data-reveal-target", "");
        target.setAttribute("data-reveal-pending", "");
        observer.observe(target);
      });
    };
    observeTargets();
    const unsubscribe = router.subscribe("onRendered", ({ pathChanged, fromLocation, toLocation }) => {
      if (!pathChanged && fromLocation?.hash === toLocation.hash) return;
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      registered = new WeakSet<Element>();
      observeTargets();
    });
    window.addEventListener("trace:startup-exiting", observeTargets);
    const contentObserver = new MutationObserver(observeTargets);
    contentObserver.observe(content, { childList: true, subtree: true });
    const finishOnFocus = () => {
      animations.forEach((animation) => animation.finish());
      content.querySelectorAll("[data-reveal-pending]:focus-within").forEach((target) => target.removeAttribute("data-reveal-pending"));
    };
    content.addEventListener("focusin", finishOnFocus);
    return () => {
      unsubscribe();
      window.removeEventListener("trace:startup-exiting", observeTargets);
      contentObserver.disconnect();
      content.querySelectorAll("[data-reveal-pending]").forEach((target) => target.removeAttribute("data-reveal-pending"));
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      content.removeEventListener("focusin", finishOnFocus);
    };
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

  function contactLink() {
    const props = {
      className: "action action-outline header-contact",
      onClick: handleNavigation,
      children: <><EnvelopeSimpleIcon aria-hidden="true" weight="bold" /> <bdi>{t.contactAction}</bdi></>,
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

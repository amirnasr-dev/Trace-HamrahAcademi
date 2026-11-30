import { Link, Outlet } from "@tanstack/react-router";

export function Layout() {
  return (
    <>
      <a className="skip-link" href="#content">
        پرش به محتوا
      </a>
      <header>
        <div className="container bar">
          <Link className="brand" to="/">
            معرفی تیم
          </Link>
          <nav aria-label="منوی اصلی">
            <Link to="/" activeOptions={{ exact: true }}>
              خانه
            </Link>
            <Link to="/team">اعضا</Link>
            <Link to="/projects">پروژه‌ها</Link>
            <Link to="/blog">وبلاگ</Link>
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

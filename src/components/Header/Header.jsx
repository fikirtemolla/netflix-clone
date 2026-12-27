import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { Search, Bell, User, ChevronDown } from "lucide-react";
import styles from "./Header.module.css";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/tv-shows", label: "TV Shows" },
  { to: "/movies", label: "Movies" },
  { to: "/latest", label: "New & Popular" },
  { to: "/my-list", label: "My List" },
  { to: "/browse/languages", label: "Browse by Language" },
];

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [query, setQuery] = useState("");

  const [notifications, setNotifications] = useState([
    { id: 1, message: "A new season is now available." },
    { id: 2, message: "Discover today's trending movies." },
    { id: 3, message: "New titles have been added." },
  ]);

  const headerRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  // Only the home page has a hero image behind the header; everywhere else
  // the header needs its own solid background so the text stays readable.
  const solid = isScrolled || pathname !== "/";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setIsProfileOpen(false);
        setIsNotifOpen(false);
        setIsMobileNavOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const navClass = ({ isActive }) =>
    `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`;
  const mobileNavClass = ({ isActive }) =>
    `${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ""}`;

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${solid ? styles.scrolled : ""}`}
    >
      <div className={styles.container}>
        {/* logo */}
        <Link to="/" className={styles.brand}>
          Fikirte Cinema Demo
        </Link>

        {/* Mobile Navigation ("Browse ▾" dropdown on tablet & mobile) */}
        <div className={styles.mobileNav}>
          <button
            onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
            className={styles.browseButton}
            aria-label="Browse Categories"
            aria-expanded={isMobileNavOpen}
          >
            <span>Browse</span>
            <ChevronDown
              size={15}
              className={`${styles.browseChevron} ${
                isMobileNavOpen ? styles.rotateChevron : ""
              }`}
            />
          </button>

          {isMobileNavOpen && (
            <div className={styles.mobileNavMenu}>
              {NAV_LINKS.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  onClick={() => setIsMobileNavOpen(false)}
                  className={mobileNavClass}
                >
                  {label}
                </NavLink>
              ))}
            </div>
          )}
        </div>

        {/* Desktop Navigation Links */}
        <nav className={styles.nav}>
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === "/"} className={navClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right Side Section */}
        <div className={styles.rightSection}>
          {/* Search */}
          <form
            className={styles.searchContanier}
            role="search"
            onSubmit={handleSearchSubmit}
          >
            <button
              type="button"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={styles.searchButton}
              aria-label="Search"
              aria-expanded={isSearchOpen}
            >
              <Search size={20} />
            </button>
            {isSearchOpen && (
              <input
                type="search"
                name="q"
                placeholder="Titles, people, genres"
                autoFocus
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Escape" && setIsSearchOpen(false)}
                className={styles.searchInput}
                aria-label="Search titles"
              />
            )}
          </form>

          {/* Notification */}
          {/* Notification */}
          <div className={styles.notifContainer}>
            <button
              type="button"
              onClick={() => {
                setIsNotifOpen(!isNotifOpen);
                setIsProfileOpen(false);
              }}
              className={styles.iconButton}
              aria-label="Notifications"
              aria-expanded={isNotifOpen}
            >
              <Bell size={20} />

              {notifications.length > 0 && (
                <span className={styles.notificationBadge}>
                  {notifications.length}
                </span>
              )}
            </button>

            {isNotifOpen && (
              <div className={styles.notifMenu}>
                {notifications.length > 0 ? (
                  <>
                    {notifications.map((notification) => (
                      <div key={notification.id} className={styles.notifItem}>
                        {notification.message}
                      </div>
                    ))}

                    <button
                      className={styles.markReadButton}
                      onClick={() => setNotifications([])}
                    >
                      Mark all as read
                    </button>
                  </>
                ) : (
                  <>
                    <p className={styles.notifEmpty}>
                      You&apos;re all caught up.
                    </p>
                    <p className={styles.notifHint}>No new notifications.</p>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Profile */}
          <div className={styles.profileContanier}>
            <button
              onClick={() => {
                setIsProfileOpen(!isProfileOpen);
                setIsNotifOpen(false);
              }}
              className={styles.profileButton}
              aria-label="Demo Profile Menu"
              aria-expanded={isProfileOpen}
            >
              <div className={styles.profileAvator}>
                <User size={18} />
              </div>
              <ChevronDown
                size={14}
                className={`${styles.profileChevron} ${
                  isProfileOpen ? styles.rotateChevron : ""
                }`}
              />
            </button>

            {isProfileOpen && (
              <div className={styles.profileMenu}>
                <Link
                  to="/account"
                  onClick={() => setIsProfileOpen(false)}
                  className={styles.profileMenuItem}
                >
                  Demo Profile
                </Link>
                <a
                  href="https://help.netflix.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsProfileOpen(false)}
                  className={styles.profileMenuItem}
                >
                  Netflix Help (External)
                </a>
                <hr className={styles.profileMenuDivider} />
                {/* There is no authentication in this project, so "Sign out"
                    just closes the menu and returns to the home page. */}
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    navigate("/");
                  }}
                  className={styles.profileMenuItem}
                >
                  Return Home
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

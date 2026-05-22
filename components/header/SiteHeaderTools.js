"use client";

import { useState } from "react";

const SEARCH_SVG = (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true">
    <path d="M7 0C11-0.1 13.4 2.1 14.6 4.9 15.5 7.1 14.9 9.8 13.9 11.4 13.7 11.7 13.6 12 13.3 12.2 13.4 12.5 14.2 13.1 14.4 13.4 15.4 14.3 16.3 15.2 17.2 16.1 17.5 16.4 18.2 16.9 18 17.5 17.9 17.6 17.9 17.7 17.8 17.8 17.2 18.3 16.7 17.8 16.4 17.4 15.4 16.4 14.3 15.4 13.3 14.3 13 14.1 12.8 13.8 12.5 13.6 12.4 13.5 12.3 13.3 12.2 13.3 12 13.4 11.5 13.8 11.3 14 10.7 14.4 9.9 14.6 9.2 14.8 8.9 14.9 8.6 14.9 8.3 14.9 8 15 7.4 15.1 7.1 15 6.3 14.8 5.6 14.8 4.9 14.5 2.7 13.6 1.1 12.1 0.4 9.7 0 8.7-0.2 7.1 0.2 6 0.3 5.3 0.5 4.6 0.9 4 1.8 2.4 3 1.3 4.7 0.5 5.2 0.3 5.7 0.2 6.3 0.1 6.5 0 6.8 0.1 7 0ZM7.3 1.5C7.1 1.6 6.8 1.5 6.7 1.5 6.2 1.6 5.8 1.7 5.4 1.9 3.7 2.5 2.6 3.7 1.9 5.4 1.7 5.8 1.7 6.2 1.6 6.6 1.4 7.4 1.6 8.5 1.8 9.1 2.4 11.1 3.5 12.3 5.3 13 5.9 13.3 6.6 13.5 7.5 13.5 7.7 13.5 7.9 13.5 8.1 13.5 8.6 13.4 9.1 13.3 9.6 13.1 11.2 12.5 12.4 11.4 13.1 9.8 13.6 8.5 13.6 6.6 13.1 5.3 12.2 3.1 10.4 1.5 7.3 1.5Z" />
  </svg>
);

const secondaryNavItems = [
  { label: "បើកសោជីវិត", href: "/program/unlock-the-life" },
  { label: "ចង់ដឹងរឿងគេ", href: "/program/reaction" },
  { label: "វនយាត្រា", href: "/program/vanna-yeatra" },
  { label: "Cicada Agent", href: "/program/cicada-agent" },
  { label: "ព្រះនាងកង្កែប", href: "/program/ladyfrog" }
];

const darkModeOptions = [
  { id: "light", label: "ភ្លឺ", icon: "☀️" },
  { id: "dark", label: "ងងឹត", icon: "🌙" },
  { id: "system", label: "តាមពេលវេលា", icon: "🕐" }
];

const userMenuItems = [
  { label: "Edit My Profile", href: "/edit-account/" },
  { label: "Movie Playlists", href: "/movie-playlists/" },
  { label: "Video Playlists", href: "/video-playlists/" },
  { label: "TV Show Playlists", href: "/tv-show-playlists/" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "វីដេអូមើលច្រើនជាងគេ", href: "#" },
  { label: "ទស្សនានៅពេលក្រោយ", href: "#" },
  { label: "កំណត់គណនី", href: "#" },
  { label: "ចាកចេញពីគណនី", href: "/wp-login.php?action=logout" }
];

export default function SiteHeaderTools() {
  const [darkOpen, setDarkOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  function selectTheme(id) {
    setTheme(id);
    setDarkOpen(false);
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", id);
    }
  }

  return (
    <div className="site-header__left">

      {/* Secondary nav */}
      <nav className="site_header__secondary-nav" aria-label="Programs">
        <ul className="nav yamm">
          {secondaryNavItems.map((item) => (
            <li key={item.label} className="menu-item">
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Search + Dark mode + User */}
      <div className="site-header__search">

        {/* Search form */}
        <form
          role="search"
          method="get"
          className="search-form masvideos-search"
          action="/searchs/"
        >
          <span className="search-btn" aria-hidden="true" />
          <label className="screen-reader-text" htmlFor="site-search-field">
            Search for:
          </label>
          <input
            type="search"
            id="site-search-field"
            className="search-field"
            placeholder="ស្វែងរក …"
            name="q"
          />
          <input type="hidden" name="site_slug" value="infotainment" />
          <button type="submit" className="search-submit" aria-label="Search">
            {SEARCH_SVG}
            <span className="screen-reader-text">Search</span>
          </button>
        </form>

        {/* Dark mode dropdown */}
        <div className="dropdown-darkmode">
          <button
            type="button"
            className="dropdown-button"
            aria-label="Theme"
            aria-expanded={darkOpen}
            onClick={() => { setDarkOpen((v) => !v); setUserOpen(false); }}
          >
            <span className="darkmode-icon" aria-hidden="true">
              {theme === "dark" ? "🌙" : theme === "system" ? "🕐" : "☀️"}
            </span>
          </button>
          {darkOpen ? (
            <div className="dropdown-content">
              {darkModeOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`dropdown-item${theme === opt.id ? " is-active" : ""}`}
                  onClick={() => selectTheme(opt.id)}
                >
                  <span>{opt.icon}</span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* User account dropdown */}
        <div className="site-header__user-account dropdown">
          <button
            type="button"
            className="site-header__user-account--link"
            aria-label="My account"
            aria-expanded={userOpen}
            onClick={() => { setUserOpen((v) => !v); setDarkOpen(false); }}
          >
            <span className="avatar avatar-32" aria-hidden="true" />
          </button>
          {userOpen ? (
            <ul className="dropdown-menu sub-menu">
              <li className="dropdown-user-info">
                <span className="display-name">Ponleu Heng Penh</span>
                <span className="username">PONLEUAMS</span>
              </li>
              {userMenuItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href="https://economy.ams.com.kh/dashboard?login=true" target="_blank" rel="noopener noreferrer">
                  Connect to ECONOMY
                </a>
              </li>
              <li>
                <a href="https://education.ams.com.kh/dashboard?login=true" target="_blank" rel="noopener noreferrer">
                  Connect to EDUCATION
                </a>
              </li>
            </ul>
          ) : null}
        </div>

      </div>
    </div>
  );
}

 "use client";

import { useEffect, useMemo, useState } from "react";
import StoryImage from "./StoryImage";
import ThemeDropdown from "./ThemeDropdown";
import { headerBrandStripLabel, headerBrandTiles, headerNavItems } from "../lib/header-data";

const footerColumns = [
  {
    title: "AMS INFOTAINMENT",
    items: [
      { label: "កម្សាន្ត", href: "#" },
      { label: "ព័ត៌មានថ្មី", href: "#" },
      { label: "កម្រងបទសម្ភាស", href: "#" },
      { label: "វីដេអូពិសេស", href: "#" },
      { label: "កម្មវិធីទស្សនា", href: "#" },
      { label: "បទពិសោធន៍", href: "#" }
    ]
  },
  {
    title: "មជ្ឈមណ្ឌលព័ត៌មានផ្សេងទៀត AMS GROUP",
    items: [
      { label: "AMS Education", href: "#" },
      { label: "AMS Economy", href: "#" },
      { label: "AMS Infotainment", href: "#" },
      { label: "AMS Khmer Civilization", href: "#" },
      { label: "AMS Central", href: "#" },
      { label: "AMS Sport", href: "#" },
      { label: "AMS TV11", href: "#" },
      { label: "AMS Radio", href: "#" }
    ]
  },
  {
    title: "តំណភ្ជាប់ផ្សេងៗ",
    items: [
      { label: "គោលការណ៍ឯកជនភាព", href: "#" },
      { label: "សំនួរញឹកញាប់", href: "#" },
      { label: "ទំនាក់ទំនង", href: "#" },
      { label: "ក្រុមការងារ", href: "#" }
    ]
  }
];

const footerSocials = [
  {
    label: "Facebook",
    href: "https://web.facebook.com/AMSinfotainment",
    icon: "https://s3.ams.com.kh/infotainment/2022/12/01_ICON_FACEBOOK.svg"
  },
  {
    label: "Twitter",
    href: "#",
    icon: "https://s3.ams.com.kh/infotainment/2022/12/01_ICON_TWITTER.svg"
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/amsinfotainment",
    icon: "https://s3.ams.com.kh/infotainment/2022/12/01_ICON_INSTAGRAM.svg"
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@amsinfotainment",
    icon: "https://s3.ams.com.kh/infotainment/2022/12/01_ICON_TIKTOK.svg"
  },
  {
    label: "Telegram",
    href: "https://t.me/AMSinfotainment",
    icon: "https://s3.ams.com.kh/infotainment/2022/12/01_ICON_TELEGRAM.svg"
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@AMSinfotainment",
    icon: "https://s3.ams.com.kh/infotainment/2022/12/01_ICON_YOUTUBE.svg"
  }
];

function HeaderNavItem({ item }) {
  const childrenWithPanels = useMemo(
    () => (item.children || []).filter((child) => Array.isArray(child.children) && child.children.length > 0),
    [item.children]
  );
  const [activeChildLabel, setActiveChildLabel] = useState(childrenWithPanels[0]?.label || "");

  useEffect(() => {
    setActiveChildLabel(childrenWithPanels[0]?.label || "");
  }, [childrenWithPanels]);

  const activeChild =
    childrenWithPanels.find((child) => child.label === activeChildLabel) || childrenWithPanels[0] || null;

  return (
    <div className={`channel-menu ${item.kind || "link"} ${item.children ? "has-children" : ""}`}>
      <a href={item.href} className={`channel-item ${item.kind || "link"}`}>
        <span>{item.label}</span>
      </a>
      {item.children ? (
        <div className="channel-dropdown">
          <div className="channel-dropdown-list">
            {item.children.map((child) => {
              const hasPanel = Array.isArray(child.children) && child.children.length > 0;
              const isActive = activeChild?.label === child.label;

              return (
                <div className="channel-dropdown-group" key={child.label}>
                  {hasPanel ? (
                    <button
                      type="button"
                      className={`channel-dropdown-title has-children${isActive ? " is-active" : ""}`}
                      onClick={() => setActiveChildLabel(child.label)}
                      onMouseEnter={() => setActiveChildLabel(child.label)}
                      onFocus={() => setActiveChildLabel(child.label)}
                    >
                      <span>{child.label}</span>
                    </button>
                  ) : (
                    <a href={child.href} className="channel-dropdown-title">
                      <span>{child.label}</span>
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          {activeChild?.children?.length ? (
            <div className="channel-dropdown-panel is-open">
              {activeChild.children.map((grandchild) => (
                <a href={grandchild.href} key={grandchild.label} className="channel-dropdown-link">
                  {grandchild.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function FooterColumn({ title, items, className = "" }) {
  return (
    <div className={`footer-column ${className}`.trim()}>
      <h4>{title}</h4>
      <div className="footer-column-links">
        {items.map((item) => (
          <a href={item.href} key={`${title}-${item.label}`}>
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export function SiteHeader() {
  const primaryNavItems = headerNavItems.filter((item) => item.kind === "link").slice(0, 2);
  const featuredNavItems = headerNavItems.filter((item) => item.kind?.startsWith("tab-"));

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <div className="topbar-main">
          <a className="brand" href="/" aria-label="AMS home">
            AMS
          </a>
          <nav className="channel-nav channel-nav-primary">
            {primaryNavItems.map((item) => (
              <HeaderNavItem key={item.label} item={item} />
            ))}
          </nav>
        </div>
        <nav className="channel-nav channel-nav-featured">
          {featuredNavItems.map((item) => (
            <HeaderNavItem key={item.label} item={item} />
          ))}
        </nav>
        <div className="topbar-tools">
          <button type="button" className="topbar-icon" aria-label="Search" />
          <ThemeDropdown />
          <button type="button" className="topbar-avatar" aria-label="Profile" />
          <button type="button" className="topbar-icon topbar-icon-chevron" aria-label="Account menu" />
        </div>
      </div>
      <div className="logo-strip">
        <div className="container logo-strip-inner">
          <span>{headerBrandStripLabel}</span>
          {headerBrandTiles.map((logo) => (
            <div className="logo-pill" key={logo.alt}>
              <StoryImage className="logo-pill-image" src={logo.image} alt={logo.alt} />
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <div className="apsara">APSARA</div>
          <p className="footer-brand-subtitle">MEDIA SERVICES</p>
        </div>

        <div className="socials" aria-label="Social media links">
          {footerSocials.map((social) => (
            <a
              href={social.href}
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              key={social.label}
            >
              <img className="social-icon" src={social.icon} alt="" />
              <span>{social.label}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="container footer-links">
        {footerColumns.map((column, index) => (
          <FooterColumn
            key={column.title}
            title={column.title}
            items={column.items}
            className={index === 1 ? "footer-column-wide" : ""}
          />
        ))}

        <div className="footer-column subscribe">
          <h4>ចុះឈ្មោះទទួល AMS ប្រចាំសប្ដាហ៍ ប្រចាំថ្ងៃថ្មីៗ</h4>
          <p>សូមចុះឈ្មោះអ៊ីមែលរបស់អ្នកដើម្បីទទួលបានព័ត៌មានថ្មីៗពីកម្មវិធី និងអត្ថបទពិសេសរបស់យើង។</p>
          <a href="#" className="footer-button">
            ចុះឈ្មោះទទួលព័ត៌មានថ្មីៗ
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>ឆ្នាំ2020 - 2024 © រក្សាសិទ្ធិគ្រប់យ៉ាងដោយ: សហគ្រាសព័ត៌មាន អប្សរា មីឌា សឺវីស៊ីស Apsara Media Services</p>
        <div className="footer-bottom-links">
          <a href="#">គោលការណ៍កិច្ចការពារ</a>
          <a href="#">លក្ខខណ្ឌប្រើប្រាស់</a>
          <a href="#">COOKIES (ខុគី)</a>
        </div>
      </div>
    </footer>
  );
}

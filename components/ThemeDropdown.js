"use client";

import { useEffect, useRef, useState } from "react";

const themeOptions = [
  { id: "light", label: "ភ្លឺ", icon: "☀" },
  { id: "dark", label: "ងងឹត", icon: "☾" },
  { id: "system", label: "តាមប្រព័ន្ធ", icon: "◐" }
];

function getSystemTheme() {
  if (typeof window === "undefined" || !window.matchMedia) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function resolveTheme(theme) {
  return theme === "system" ? getSystemTheme() : theme;
}

export default function ThemeDropdown() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const rootRef = useRef(null);

  useEffect(() => {
    const savedTheme = typeof window !== "undefined" ? window.localStorage.getItem("ams-theme") : null;
    const initialTheme = savedTheme || "light";
    setTheme(initialTheme);
    document.documentElement.setAttribute("data-theme", resolveTheme(initialTheme));

    const mediaQuery = window.matchMedia?.("(prefers-color-scheme: dark)");
    const handleChange = () => {
      if ((window.localStorage.getItem("ams-theme") || "light") === "system") {
        document.documentElement.setAttribute("data-theme", getSystemTheme());
      }
    };

    mediaQuery?.addEventListener?.("change", handleChange);
    return () => mediaQuery?.removeEventListener?.("change", handleChange);
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelect(nextTheme) {
    setTheme(nextTheme);
    setOpen(false);
    document.documentElement.setAttribute("data-theme", resolveTheme(nextTheme));
    window.localStorage.setItem("ams-theme", nextTheme);
  }

  const activeOption = themeOptions.find((option) => option.id === theme) || themeOptions[0];

  return (
    <div className="theme-dropdown" ref={rootRef}>
      <button
        type="button"
        className="topbar-icon theme-dropdown__trigger"
        aria-label="Theme"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="theme-dropdown__trigger-icon" aria-hidden="true">
          {activeOption.icon}
        </span>
      </button>

      {open ? (
        <div className="theme-dropdown__menu" role="menu" aria-label="Theme options">
          {themeOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`theme-dropdown__item${theme === option.id ? " is-active" : ""}`}
              onClick={() => handleSelect(option.id)}
              role="menuitem"
            >
              <span className="theme-dropdown__item-icon" aria-hidden="true">
                {option.icon}
              </span>
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

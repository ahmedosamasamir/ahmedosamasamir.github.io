import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaSun,
  FaMoon,
  FaGlobe,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import "./header.css";
import "./portfolio-header.css";

import logo from "../componants/img/logo.jpg";
import { DarkModeContext } from "../DarkModeContext/DarkModeContext";
import { LanguageContext } from "../LanguageContext/LanguageContext";

const Header = () => {
  const { darkMode, toggleDarkMode } = useContext(DarkModeContext);
  const { language, setLanguage } = useContext(LanguageContext);
  const location = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollYRef = useRef(0);

  const ar = language === "ar";

  const nav = useMemo(
    () =>
      ar
        ? [
            ["home", "الرئيسية"],
            ["about", "نبذة عني"],
            ["skills", "المهارات"],
            ["projects", "المشاريع"],
            ["certificates", "الشهادات"],
            ["services", "الخدمات"],
            ["contact", "تواصل"],
          ]
        : [
            ["home", "Home"],
            ["about", "About"],
            ["skills", "Skills"],
            ["projects", "Projects"],
            ["services", "Services"],
            ["certificates", "Certificates"],
            ["contact", "Contact"],
          ],
    [ar]
  );

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY || window.pageYOffset || 0;
      const previousScrollY = lastScrollYRef.current;

      if (currentScrollY <= 24 || menuOpen) {
        setHidden(false);
      } else if (currentScrollY > previousScrollY && currentScrollY > 90) {
        setHidden(true);
      } else if (currentScrollY < previousScrollY) {
        setHidden(false);
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener("resize", closeMenu);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", closeMenu);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [menuOpen]);

  const handleNavigation = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("portfolio:navigate", { detail: { id } })
        );
      }, 60);
      return;
    }

    window.history.replaceState(null, "", `#${id}`);
    window.dispatchEvent(
      new CustomEvent("portfolio:navigate", { detail: { id } })
    );
  };

  const handleLanguageChange = () => {
    setLanguage(ar ? "en" : "ar");
    setMenuOpen(false);
  };

  return (
    <header
      className={`header portfolio-header ${darkMode ? "dark" : "light"} ${
        hidden && !menuOpen ? "hide-header" : ""
      }`}
      dir={ar ? "rtl" : "ltr"}
    >
      <a
        className="brand-lockup"
        href="#home"
        aria-label="CodeLightEG home"
        onClick={(event) => handleNavigation(event, "home")}
      >
        <img src={logo} alt="CodeLightEG logo" />

        <span className="brand-name">
          CodeLight<span>EG</span>
        </span>
      </a>

      <nav
        id="main-navigation"
        className={`top-navigation ${menuOpen ? "open" : ""}`}
        aria-label={ar ? "القائمة الرئيسية" : "Main navigation"}
      >
        {nav.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(event) => handleNavigation(event, id)}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="header-controls">
        <button
          type="button"
          className="icon-control theme-control"
          onClick={toggleDarkMode}
          aria-label={
            darkMode ? "Switch to light mode" : "Switch to dark mode"
          }
          title={darkMode ? "Light Mode" : "Dark Mode"}
        >
          {darkMode ? (
            <>
              <FaSun />
              <FaMoon className="chosen" />
            </>
          ) : (
            <>
              <FaSun className="chosen" />
              <FaMoon />
            </>
          )}
        </button>

        <button
          type="button"
          className="language-control"
          onClick={handleLanguageChange}
          aria-label={ar ? "Switch to English" : "التغيير إلى العربية"}
        >
          <FaGlobe />
          <span>{ar ? "English" : "عربي"}</span>
        </button>

        <button
          type="button"
          className="mobile-menu-control"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={
            menuOpen
              ? ar
                ? "إغلاق القائمة"
                : "Close menu"
              : ar
                ? "فتح القائمة"
                : "Open menu"
          }
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
};

export default Header;
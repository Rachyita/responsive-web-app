"use client";
import { useState, useEffect } from "react";
import styles from "./style.module.css";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "About", href: "#" },
    { name: "Features", href: "#" },
    { name: "Customers", href: "#" },
    { name: "Pricing", href: "#" },
    { name: "Contact", href: "#" },
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024 && isOpen) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isOpen]);

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.logoContainer}>
          <img src="/logo.svg" alt="Logo" className={styles.logo} />
        </div>

        <div className={styles.navLinks}>
          {navigation.map((item) => (
            <a href={item.href} key={item.name} className={styles.link}>
              {item.name}
            </a>
          ))}
        </div>

        <div className={styles.rightActions}>
          <button aria-label="Search" className={styles.searchBtn}>
            <img
              src="/icons/search.svg"
              alt="Search Icon"
              className={styles.searchIcon}
            />
          </button>

          <a href="/sign-in" className={styles.signInBtn}>
            Sign In
          </a>
        </div>

        {/* Hamburger (tablet + mobile) */}
        <button
          className={styles.hamburger}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <svg
            className={styles.hamburgerIcon}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </nav>

      {isOpen && (
        <div className={styles.mobileMenu}>
          {navigation.map((item) => (
            <a
              href={item.href}
              key={item.name}
              className={styles.mobileLink}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}

          <a
            href="sign-in"
            className={styles.mobileSignIn}
            onClick={() => setIsOpen(false)}
          >
            Sign In
          </a>
        </div>
      )}
    </header>
  );
}

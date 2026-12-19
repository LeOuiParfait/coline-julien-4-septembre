"use client";
import { useState, useEffect } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(entry.target.id);
          });
        },
        { rootMargin: "-20% 0px -60% 0px" },
      );
      document
        .querySelectorAll("main section[id]")
        .forEach((section) => observer.observe(section));
    }
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      observer?.disconnect();
    };
  }, []);
  return (
    <header className="header" id="header">
      <a className="brand" href="#accueil" aria-label="Retour à l'accueil">
        <span className="monogram">
          C<span>&</span>J
        </span>
        <span className="brand-date">04.09.27</span>
      </a>
      <button
        className="menu-button"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-controls="navigation"
        aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
      >
        <span></span>
        <span></span>
      </button>
      <nav
        id="navigation"
        className={menuOpen ? "open" : undefined}
        onClick={() => setMenuOpen(false)}
        aria-label="Navigation principale"
      >
        <a
          href="#les-maries"
          className={activeSection === "les-maries" ? "active" : undefined}
        >
          Les mariés
        </a>
        <a
          href="#histoire"
          className={activeSection === "histoire" ? "active" : undefined}
        >
          Notre histoire
        </a>
        <a
          href="#programme"
          className={activeSection === "programme" ? "active" : undefined}
        >
          La journée
        </a>
        <a
          href="#lieux"
          className={activeSection === "lieux" ? "active" : undefined}
        >
          Les lieux
        </a>
        <a
          href="#infos"
          className={activeSection === "infos" ? "active" : undefined}
        >
          Infos pratiques
        </a>
      </nav>
      <a className="button button-small header-rsvp" href="#rsvp">
        Confirmer ma présence
      </a>
    </header>
  );
}

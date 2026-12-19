"use client";
import { useEffect } from "react";

// Une seule observation des éléments animés, nettoyée lors du démontage.
export default function RevealAnimations() {
  useEffect(() => {
    const elements = [...document.querySelectorAll(".reveal")];
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );

    document.documentElement.classList.add("js");
    elements.forEach((element) => {
      element.style.setProperty("--delay", (element.dataset.delay || 0) + "ms");
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("js");
    };
  }, []);
  return null;
}

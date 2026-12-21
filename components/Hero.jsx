export default function Hero() {
  return (
    <section id="accueil" className="hero">
      <img
        src="/assets/hero.webp"
        alt="Coline et Julien, main dans la main dans une allée aux couleurs de l'automne"
        className="hero-photo"
      />
      <div className="hero-shade"></div>
      <div className="hero-inner">
        <p className="eyebrow hero-label">Nous nous marions</p>
        <h1>
          Coline <span>&</span> Julien
        </h1>
        <div className="hero-rule">
          <span></span>♡<span></span>
        </div>
        <p className="hero-date">Samedi 4 septembre 2027</p>
        <p className="hero-place">Ballancourt-sur-Essonne · France</p>
      </div>
      <div className="hero-bottom">
        <a className="hero-discover" href="#invitation">
          Découvrir notre invitation <span className="scroll-line"></span>
        </a>
      </div>
    </section>
  );
}

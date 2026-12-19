export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-image"></div>
      <div className="footer-content">
        <span className="footer-monogram">C & J</span>
        <h2>Vivement le 4 septembre.</h2>
        <p>Nous avons hâte de partager ce moment avec vous.</p>
        <a href="#rsvp" className="button button-light">
          Confirmer ma présence
        </a>
        <p className="footer-credit">
          Une invitation imaginée avec{" "}
          <a href="https://leouiparfait.com/" target="_blank" rel="noopener">
            Le Oui Parfait
          </a>
        </p>
      </div>
    </footer>
  );
}

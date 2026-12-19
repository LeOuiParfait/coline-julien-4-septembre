export default function Practical() {
  return (
    <section className="practical section" id="infos">
      <div className="container practical-grid">
        <div className="reveal">
          <p className="eyebrow">Profitez pleinement de la fête</p>
          <h2>
            Où dormir
            <br />
            <em>près de nous ?</em>
          </h2>
          <p>
            Pour prolonger cette belle journée en toute tranquillité, voici
            quelques possibilités d'hébergement à proximité du lieu de
            réception.
          </p>
        </div>
        <div className="lodging-list reveal">
          <article>
            <div>
              <h3>Hôtel Kyriad</h3>
              <p>Saint-Fargeau-Ponthierry · À proximité de la réception</p>
            </div>
            <a
              className="text-link"
              href="https://www.louvrehotels.com/fr-fr/hotels/kyriad-saint-fargeau-ponthierry-apollonia"
              target="_blank"
              rel="noopener"
            >
              Consulter
            </a>
          </article>
          <article>
            <div>
              <h3>La Ferme d'Auxonnettes</h3>
              <p>Sur le lieu de réception</p>
            </div>
            <a
              className="text-link"
              href="https://www.ferme-auxonnettes.fr"
              target="_blank"
              rel="noopener"
            >
              Consulter
            </a>
          </article>
          <article>
            <div>
              <h3>Airbnb</h3>
              <p>À Saint-Fargeau-Ponthierry et aux alentours</p>
            </div>
            <a
              className="text-link"
              href="https://www.airbnb.fr/s/Saint~Fargeau~Ponthierry--France/homes"
              target="_blank"
              rel="noopener"
            >
              Rechercher
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

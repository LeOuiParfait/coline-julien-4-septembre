export default function Venue() {
  return (
    <section className="venue section" id="lieux">
      <div className="container">
        <div className="venue-heading reveal">
          <p className="eyebrow">Rendez-vous</p>
          <h2>
            Les lieux <em>de notre mariage</em>
          </h2>
          <p>
            De nos premiers « oui » à une soirée que nous n'oublierons jamais.
          </p>
        </div>
        <div className="ceremony-locations reveal">
          <article>
            <span className="location-type">Cérémonie civile · 14h</span>
            <h3>Mairie de Ballancourt-sur-Essonne</h3>
            <a
              className="text-link"
              href="https://www.google.com/maps/search/?api=1&query=Mairie+Ballancourt-sur-Essonne"
              target="_blank"
              rel="noopener"
            >
              Voir l'itinéraire
            </a>
          </article>
          <article>
            <span className="location-type">Cérémonie religieuse · 15h30</span>
            <h3>Paroisse Saint-Martin</h3>
            <p>Ballancourt-sur-Essonne</p>
            <a
              className="text-link"
              href="https://www.google.com/maps/search/?api=1&query=Paroisse+Saint-Martin+Ballancourt-sur-Essonne"
              target="_blank"
              rel="noopener"
            >
              Voir l'itinéraire
            </a>
          </article>
        </div>
        <article className="venue-feature reveal">
          <div className="venue-photos">
            <figure>
              <img
                src="/assets/ferme-auxonnettes-exterieur-hd.webp"
                alt="La cour végétalisée et les bâtiments en pierre de la Ferme d’Auxonnettes"
                loading="lazy"
              />
              <figcaption>La cour et le jardin</figcaption>
            </figure>
            <figure>
              <img
                src="/assets/ferme-auxonnettes-ceremonie-hd.webp"
                alt="Espace de cérémonie en plein air de la Ferme d'Auxonnettes, décoré d'arbres en fleurs"
                loading="lazy"
              />
              <figcaption>La cérémonie en plein air</figcaption>
            </figure>
          </div>
          <div className="venue-description">
            <p className="eyebrow">La réception · Dès 17h30</p>
            <h3>
              La Ferme
              <br />
              <em>d'Auxonnettes</em>
            </h3>
            <p>
              Dans ce décor chargé d'histoire, nous célébrerons notre amour,
              entourés de nos proches, dans une ambiance empreinte de douceur et
              de raffinement.
            </p>
            <address>
              33 rue du Caporal Eugène Petit
              <br />
              77310 Saint-Fargeau-Ponthierry
            </address>
            <a
              className="button"
              href="https://www.google.com/maps/search/?api=1&query=La+Ferme+d%27Auxonnettes+33+rue+du+Caporal+Eug%C3%A8ne+Petit+Saint-Fargeau-Ponthierry"
              target="_blank"
              rel="noopener"
            >
              Ouvrir l'itinéraire
            </a>
            <a
              className="text-link venue-site"
              href="https://www.ferme-auxonnettes.fr"
              target="_blank"
              rel="noopener"
            >
              Visiter le lieu
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

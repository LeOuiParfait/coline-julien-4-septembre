export default function FAQ() {
  return (
    <section className="faq section" id="questions">
      <div className="container faq-grid">
        <div className="reveal">
          <p className="eyebrow">Les petites questions</p>
          <h2>
            Tout savoir
            <br />
            <em>avant le jour J.</em>
          </h2>
        </div>
        <div className="accordion reveal">
          <details>
            <summary>À quelle heure faut-il arriver ?</summary>
            <p>
              Prévoyez d'arriver quelques minutes avant le début de chaque
              cérémonie, pour que tout le monde soit installé avant les mariés.
              La cérémonie civile débute à 14h et la cérémonie religieuse à
              15h30.
            </p>
          </details>
          <details>
            <summary>Les enfants sont-ils invités ?</summary>
            <p>
              Les enfants mineurs sont évidemment invités avec leurs parents.
              Pour toute question concernant leur accueil, contactez-nous.
            </p>
          </details>
          <details>
            <summary>Les accompagnants sont-ils invités ?</summary>
            <p>
              Les couples sont conviés ensemble. Précisez le nom de votre
              accompagnant dans votre réponse. En cas de doute, n'hésitez pas à
              revenir vers nous.
            </p>
          </details>
          <details>
            <summary>Comment rejoindre le lieu de réception ?</summary>
            <p>
              Retrouvez les itinéraires et l'adresse de la Ferme d'Auxonnettes
              dans la rubrique <a href="#lieux">Les lieux</a>.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}

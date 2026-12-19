export default function Programme() {
  return (
    <section className="programme" id="programme">
      <div className="programme-image">
        <img
          src="/assets/vie-a-deux.webp"
          alt="Coline et Julien s’embrassent, la bague de fiançailles au premier plan"
          width="1536"
          height="2048"
          loading="lazy"
        />
        <div className="programme-caption">
          Une journée.
          <br />
          <em>Une vie à deux.</em>
        </div>
      </div>
      <div className="programme-content reveal">
        <p className="eyebrow">Samedi 4 septembre</p>
        <h2>
          Le programme
          <br />
          <em>de notre journée</em>
        </h2>
        <ol className="schedule">
          <li>
            <time>14h00</time>
            <span className="timeline-dot"></span>
            <div>
              <h3>Cérémonie civile</h3>
              <p>Mairie de Ballancourt-sur-Essonne</p>
            </div>
          </li>
          <li>
            <time>15h30</time>
            <span className="timeline-dot"></span>
            <div>
              <h3>Cérémonie religieuse</h3>
              <p>Paroisse Saint-Martin</p>
            </div>
          </li>
          <li>
            <time>17h30</time>
            <span className="timeline-dot"></span>
            <div>
              <h3>Vin d'honneur</h3>
              <p>La Ferme d'Auxonnettes</p>
            </div>
          </li>
          <li>
            <time>18h00</time>
            <span className="timeline-dot"></span>
            <div>
              <h3>Les photos</h3>
              <p>Un moment pour immortaliser nos souvenirs</p>
            </div>
          </li>
          <li>
            <time>20h00</time>
            <span className="timeline-dot"></span>
            <div>
              <h3>Le repas et la fête</h3>
              <p>La Ferme d'Auxonnettes</p>
            </div>
          </li>
        </ol>
        <a href="#lieux" className="button button-light">
          Découvrir les lieux
        </a>
      </div>
    </section>
  );
}

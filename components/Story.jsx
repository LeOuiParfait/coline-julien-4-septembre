export default function Story() {
  return (
    <section className="story section" id="histoire">
      <img
        className="botanical story-leaf"
        src="/assets/eucalyptus.png"
        alt=""
        aria-hidden="true"
      />
      <div className="container">
        <div className="story-heading reveal">
          <p className="eyebrow">Nous, depuis 2024</p>
          <h2>
            Notre histoire <em>d'amour</em>
          </h2>
          <p className="lead">
            Tout a commencé par un match en mars 2024…
            <br />
            et nous n'imaginions pas le chemin qui nous attendait.
          </p>
          <p>
            Des premiers week-ends à nos voyages, des petites habitudes aux
            grandes décisions, nous avons appris à nous connaître et à
            construire une relation faite de confiance, de complicité et
            d'amour. Aujourd'hui, nous avons hâte d'écrire la suite avec vous.
          </p>
        </div>
        <div className="memories">
          <article className="memory reveal">
            <div className="memory-image">
              <img
                src="/assets/souvenir-1-hd.webp"
                alt="Souvenir des débuts de Coline et Julien"
                loading="lazy"
              />
            </div>
            <div className="memory-text">
              <p className="eyebrow">23 août 2024</p>
              <h3>Le début de nous</h3>
              <p>
                Après plusieurs mois à nous découvrir, nous nous rendons à
                l'évidence : nous ne pouvions plus faire l'un sans l'autre. Un
                soir d'été, notre histoire devient officielle.
              </p>
            </div>
          </article>
          <article className="memory reveal" data-delay="100">
            <div className="memory-image">
              <img
                src="/assets/souvenir-2-hd.webp"
                alt="Coline et Julien lors de leur voyage au Mexique"
                loading="lazy"
              />
            </div>
            <div className="memory-text">
              <p className="eyebrow">Mars 2025</p>
              <h3>Le Mexique</h3>
              <p>
                Notre premier voyage en amoureux. Des paysages incroyables, une
                culture enrichissante et surtout, la certitude que nous voulions
                partager notre quotidien.
              </p>
            </div>
          </article>
          <article className="memory reveal">
            <div className="memory-image">
              <img
                src="/assets/souvenir-3-hd.webp"
                alt="Les bagages de leur emménagement"
                loading="lazy"
              />
            </div>
            <div className="memory-text">
              <p className="eyebrow">27 juin 2025</p>
              <h3>Notre petit cocon</h3>
              <p>
                Après dix mois d'allers-retours entre Neuilly-sur-Marne et
                Ballancourt-sur-Essonne, nous emménageons enfin ensemble. Coline
                devient officiellement Ballancourtoise !
              </p>
            </div>
          </article>
          <article className="memory reveal" data-delay="100">
            <div className="memory-image">
              <img
                src="/assets/souvenir-4-hd.webp"
                alt="Leurs mains et la bague de fiançailles"
                loading="lazy"
              />
            </div>
            <div className="memory-text">
              <p className="eyebrow">23 août 2026</p>
              <h3>Le plus beau des oui</h3>
              <p>
                Un dîner italien, un Coca zéro (toujours !), des souvenirs
                partagés… puis, de retour chez nous, une merveilleuse demande :
                « Coline, est-ce que tu veux m'épouser ? »
              </p>
            </div>
          </article>
        </div>
        <p className="story-end reveal">Et le plus beau reste à écrire…</p>
      </div>
    </section>
  );
}

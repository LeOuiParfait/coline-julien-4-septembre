export default function MeetCouple() {
  return (
    <section className="meet-couple section" id="les-maries">
      <img
        className="botanical meet-leaf meet-leaf-left"
        src="/assets/eucalyptus.png"
        alt=""
        aria-hidden="true"
      />
      <img
        className="botanical meet-leaf meet-leaf-right"
        src="/assets/eucalyptus.png"
        alt=""
        aria-hidden="true"
      />
      <div className="container">
        <div className="meet-heading reveal">
          <h2>
            Avant de devenir <em>nous.</em>
          </h2>
          <p>
            Deux petites histoires, deux grands sourires… et un destin qu'on
            n'imaginait pas encore.
          </p>
        </div>
        <div className="meet-grid">
          <figure className="baby-card baby-julien reveal">
            <div className="baby-paper">
              <img
                src="/assets/julien-enfant.webp"
                alt="Julien lorsqu'il était bébé"
                width="1643"
                height="2048"
                loading="lazy"
              />
              <figcaption>Salut, moi c'est Julien !</figcaption>
            </div>
          </figure>
          <div className="meet-center reveal" data-delay="100">
            <span className="meet-heart" aria-hidden="true">
              ♡
            </span>
            <p className="meet-transition">Et quelques années plus tard…</p>
            <p className="meet-announcement">On se marie !</p>
            <p className="meet-date">4 septembre 2027</p>
          </div>
          <figure className="baby-card baby-coline reveal" data-delay="180">
            <div className="baby-paper">
              <img
                src="/assets/coline-enfant.webp"
                alt="Coline lorsqu'elle était bébé"
                width="2048"
                height="1536"
                loading="lazy"
              />
              <figcaption>Coucou, moi c'est Coline !</figcaption>
            </div>
          </figure>
        </div>
        <div className="meet-end reveal">
          <a className="text-link" href="#histoire">
            Découvrir notre histoire
          </a>
        </div>
      </div>
    </section>
  );
}

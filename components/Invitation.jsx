"use client";
import { useState } from "react";

export default function Invitation() {
  const [open, setOpen] = useState(false);
  return (
    <section className="invitation section" id="invitation">
      <img
        className="botanical invite-leaf"
        src="/assets/eucalyptus.png"
        alt=""
        aria-hidden="true"
      />
      <div className="container invitation-grid">
        <div className="reveal invitation-copy">
          <p className="eyebrow">Vous êtes invités</p>
          <h2>
            Chaque histoire
            <br />a son moment.
            <br />
            <em>Voici le nôtre.</em>
          </h2>
          <p className="lead">
            Une journée, une promesse, une histoire à célébrer.
          </p>
          <p>
            Après avoir écrit les premières pages de notre histoire à deux, nous
            avons décidé d'en écrire un nouveau chapitre entourés des personnes
            qui comptent le plus pour nous.
          </p>
          <p>
            C'est avec beaucoup de bonheur que nous vous invitons à partager
            cette journée si particulière à nos côtés.
          </p>
          <p className="signature">Coline & Julien</p>
        </div>
        <div className="invitation-art reveal" data-delay="120">
          <div className="envelope-area">
            <button
              className={open ? "envelope open" : "envelope"}
              id="envelope"
              type="button"
              aria-expanded={open}
              aria-label={
                open ? "Refermer le faire-part" : "Ouvrir le faire-part"
              }
              onClick={() => setOpen(!open)}
            >
              <span className="envelope-back"></span>
              <span className="letter">
                <span className="letter-ornament">C & J</span>
                <span className="letter-title">Coline & Julien</span>
                <span className="letter-text">
                  vous invitent à leur mariage
                </span>
                <span className="letter-date">04 septembre 2027</span>
                <span className="letter-location">Ballancourt-sur-Essonne</span>
              </span>
              <span className="envelope-front"></span>
              <span className="envelope-flap"></span>
              <span className="seal">
                C <i>&</i> J
              </span>
            </button>
            <img
              className="envelope-flower"
              src="/assets/rose.png"
              alt=""
              aria-hidden="true"
            />
            <img
              className="envelope-foliage"
              src="/assets/eucalyptus.png"
              alt=""
              aria-hidden="true"
            />
          </div>
          <p className="envelope-hint" id="envelopeHint">
            {open
              ? "Une journée, une promesse, une vie à deux."
              : "Touchez le cachet pour ouvrir le faire-part"}
          </p>
        </div>
      </div>
    </section>
  );
}

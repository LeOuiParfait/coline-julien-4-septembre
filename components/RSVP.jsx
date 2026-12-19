"use client";
import { useRef, useState } from "react";

// Le formulaire prépare un e-mail. Pour envoyer automatiquement les réponses,
// il faudra connecter votre propre service de messagerie ou une API.
const RECIPIENT = "coline.servas@gmail.com";

export default function RSVP() {
  const [attendance, setAttendance] = useState("");
  const notAttending = attendance === "Non, malheureusement";
  const [reply, setReply] = useState("");
  const [mailHref, setMailHref] = useState("mailto:" + RECIPIENT);
  const [copyStatus, setCopyStatus] = useState("");
  const dialogRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const yes = data.get("attendance") === "Oui, avec plaisir !";
    const lines = [
      "Bonjour Coline et Julien,",
      "",
      "Voici ma réponse à votre invitation du 4 septembre 2027.",
      "Nom : " + data.get("name"),
      "E-mail : " + data.get("email"),
      "Présence : " + data.get("attendance"),
      ...(yes
        ? [
            "Nombre de personnes : " + data.get("guests"),
            "Accompagnants : " + (data.get("companions") || "Non précisé"),
            "Moments : " + (data.getAll("moments").join(", ") || "À préciser"),
          ]
        : []),
      "Message : " + (data.get("message") || "—"),
      "",
      "À bientôt !",
    ];
    const response = lines.join("\n");
    setReply(response);
    setMailHref(
      "mailto:" +
        RECIPIENT +
        "?subject=" +
        encodeURIComponent(
          "RSVP mariage Coline & Julien — " + data.get("name"),
        ) +
        "&body=" +
        encodeURIComponent(response),
    );
    setCopyStatus("");
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  async function copyResponse() {
    try {
      await navigator.clipboard.writeText(reply);
      setCopyStatus("Réponse copiée.");
    } catch {
      setCopyStatus(
        "La copie est indisponible. Utilisez le bouton de messagerie.",
      );
    }
  }
  return (
    <>
      <section className="rsvp section" id="rsvp">
        <img
          className="botanical rsvp-leaf"
          src="/assets/eucalyptus.png"
          alt=""
          aria-hidden="true"
        />
        <img
          className="botanical rsvp-rose"
          src="/assets/rose.png"
          alt=""
          aria-hidden="true"
        />
        <div className="container rsvp-grid">
          <div className="rsvp-copy reveal">
            <p className="eyebrow">À nos côtés</p>
            <h2>
              On a hâte
              <br />
              <em>de vous retrouver.</em>
            </h2>
            <p>
              Votre présence rendra cette journée encore plus belle. Dites-nous
              si vous pourrez célébrer ce moment avec nous.
            </p>
            <p className="signature">
              Avec amour,
              <br />
              Coline & Julien
            </p>
            <p className="contact-note">
              Une question ?{" "}
              <a href="mailto:coline.servas@gmail.com">Écrivez-nous</a>.
            </p>
          </div>
          <form
            className="rsvp-form reveal"
            id="rsvpForm"
            onSubmit={handleSubmit}
          >
            <h3>Confirmer ma présence</h3>
            <p className="rsvp-deadline">
              Merci de nous répondre avant le <strong>1er juillet 2027</strong>.
            </p>
            <div className="two-fields">
              <label>
                Nom et prénom
                <input
                  name="name"
                  autoComplete="name"
                  placeholder="Votre nom complet"
                  required
                />
              </label>
              <label>
                Adresse e-mail
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="vous@exemple.fr"
                  required
                />
              </label>
            </div>
            <fieldset>
              <legend>Serez-vous présent(e) ?</legend>
              <div className="radio-options">
                <label>
                  <input
                    type="radio"
                    name="attendance"
                    onChange={(event) => setAttendance(event.target.value)}
                    value="Oui, avec plaisir !"
                    required
                  />{" "}
                  Oui, avec plaisir !
                </label>
                <label>
                  <input
                    type="radio"
                    name="attendance"
                    onChange={(event) => setAttendance(event.target.value)}
                    value="Non, malheureusement"
                  />{" "}
                  Non, malheureusement
                </label>
              </div>
            </fieldset>
            <div id="attendingFields" hidden={notAttending}>
              <label>
                Nombre de personnes, vous compris
                <select name="guests" disabled={notAttending}>
                  <option value="1">1 personne</option>
                  <option value="2">2 personnes</option>
                  <option value="3">3 personnes</option>
                  <option value="4">4 personnes</option>
                  <option value="5">5 personnes</option>
                  <option value="6">6 personnes</option>
                </select>
              </label>
              <label>
                Prénoms des accompagnants (le cas échéant)
                <input
                  name="companions"
                  disabled={notAttending}
                  placeholder="Ex. Camille, Léa"
                />
              </label>
              <fieldset>
                <legend>Moments auxquels vous participerez</legend>
                <div className="check-list">
                  <label>
                    <input
                      type="checkbox"
                      name="moments"
                      disabled={notAttending}
                      value="Cérémonie civile"
                    />{" "}
                    Cérémonie civile
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      name="moments"
                      disabled={notAttending}
                      value="Cérémonie religieuse"
                    />{" "}
                    Cérémonie religieuse
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      name="moments"
                      disabled={notAttending}
                      value="Réception"
                    />{" "}
                    Réception
                  </label>
                </div>
              </fieldset>
            </div>
            <label>
              Un petit mot ou des précisions
              <textarea
                name="message"
                rows="3"
                placeholder="Un message, une allergie ou une information utile…"
              ></textarea>
            </label>
            <button className="button submit-button" type="submit">
              Préparer ma réponse
            </button>
            <p className="form-note">
              Votre réponse sera préparée pour être envoyée aux mariés par
              e-mail.
            </p>
            <div className="response-contact">
              <p>
                Besoin de modifier votre réponse après le 1er juillet 2027 ?
                Contactez-nous dans les plus brefs délais.
              </p>
              <div>
                <a href="tel:+33607995250">Coline : 06.07.99.52.50</a>
                <a href="tel:+33781227123">Julien : 07.81.22.71.23</a>
              </div>
            </div>
          </form>
        </div>
      </section>
      <dialog
        id="responseDialog"
        ref={dialogRef}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
        aria-labelledby="responseTitle"
      >
        <div className="dialog-inner">
          <button
            className="close-dialog"
            onClick={closeDialog}
            type="button"
            aria-label="Fermer"
          >
            ×
          </button>
          <span className="dialog-heart" aria-hidden="true">
            ♡
          </span>
          <h2 id="responseTitle">Merci du fond du cœur !</h2>
          <p>
            Merci beaucoup d'avoir pris le temps de répondre à notre formulaire.
          </p>
          <p>
            Nous avons hâte de partager cette belle journée avec vous et de
            créer ensemble de merveilleux souvenirs.
          </p>
          <p className="response-date">
            Rendez-vous le 4 septembre 2027 pour célébrer notre amour !
          </p>
          <p className="signature response-signature">Coline & Julien</p>
          <div className="send-response">
            <p>
              Votre réponse est prête. Pour la transmettre aux mariés, pensez à
              l'envoyer depuis votre messagerie.
            </p>
            <a className="button" id="mailLink" href={mailHref}>
              Envoyer ma réponse par e-mail
            </a>
            <button
              type="button"
              className="text-button copy-answer"
              id="copyResponse"
              onClick={copyResponse}
            >
              Copier ma réponse
            </button>
            <p id="copyStatus" aria-live="polite">
              {copyStatus}
            </p>
          </div>
          <div className="response-contact">
            <h3>Modifier votre réponse</h3>
            <p>
              Si vous avez besoin de modifier votre réponse après le 1er juillet
              2027, merci de bien vouloir nous contacter dans les plus brefs
              délais :
            </p>
            <div>
              <a href="tel:+33607995250">Coline : 06.07.99.52.50</a>
              <a href="tel:+33781227123">Julien : 07.81.22.71.23</a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

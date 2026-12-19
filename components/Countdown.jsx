"use client";
import { useEffect, useState } from "react";

const WEDDING_DATE = "2027-09-04T14:00:00+02:00";

function downloadCalendar() {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Coline et Julien//Mariage//FR",
    "BEGIN:VEVENT",
    "UID:coline-julien-20270904@leouiparfait.com",
    "DTSTAMP:20261219T000000Z",
    "DTSTART:20270904T120000Z",
    "DTEND:20270905T000000Z",
    "SUMMARY:Mariage de Coline et Julien",
    "LOCATION:Ballancourt-sur-Essonne / La Ferme d’Auxonnettes",
    "DESCRIPTION:Cérémonie civile à 14h.",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ];
  const url = URL.createObjectURL(
    new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "Mariage-Coline-Julien.ics";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Countdown() {
  const [values, setValues] = useState(["—", "—", "—", "—"]);
  useEffect(() => {
    const tick = () => {
      const seconds = Math.max(
        0,
        Math.floor((new Date(WEDDING_DATE).getTime() - Date.now()) / 1000),
      );
      setValues(
        [
          Math.floor(seconds / 86400),
          Math.floor((seconds % 86400) / 3600),
          Math.floor((seconds % 3600) / 60),
          seconds % 60,
        ].map((value) => String(value).padStart(2, "0")),
      );
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <section className="countdown-section" id="date">
      <div className="container countdown-grid reveal">
        <div>
          <p className="eyebrow">Le grand jour approche</p>
          <h2>
            Le début de
            <br />
            <em>notre pour toujours.</em>
          </h2>
          <p>4 septembre 2027</p>
        </div>
        <div className="count-right">
          <div
            className="countdown"
            aria-label="Compte à rebours avant le mariage"
          >
            <div>
              <strong id="days">{values[0]}</strong>
              <span>Jours</span>
            </div>
            <b>:</b>
            <div>
              <strong id="hours">{values[1]}</strong>
              <span>Heures</span>
            </div>
            <b>:</b>
            <div>
              <strong id="minutes">{values[2]}</strong>
              <span>Minutes</span>
            </div>
            <b>:</b>
            <div>
              <strong id="seconds">{values[3]}</strong>
              <span>Secondes</span>
            </div>
          </div>
          <button
            className="text-button"
            id="calendar"
            type="button"
            onClick={downloadCalendar}
          >
            Ajouter la date à mon calendrier{" "}
            <span className="tiny-calendar" aria-hidden="true"></span>
          </button>
        </div>
      </div>
    </section>
  );
}

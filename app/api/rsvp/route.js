import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const esc = (s) =>
  s
    .replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c])
    .replace(/[^\x00-\x7F]/g, (c) => `&#x${(c.codePointAt(0) ?? 0).toString(16).toUpperCase()};`);

function html(noms, mail, presence, rows, message) {
  const ok = presence.startsWith("Oui");
  const badge = ok
    ? "background:#e1ebe5;border:1px solid #a9c4b4;color:#3c5a50"
    : "background:#f5e6e4;border:1px solid #dcb8b3;color:#96534c";
  const trs = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 0;border-bottom:1px solid #e8efec;color:#75998c;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;vertical-align:top;width:42%">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid #e8efec;color:#2e403a;font-size:15px">${esc(v).replace(/\n/g, "<br>")}</td></tr>`
    )
    .join("");
  const bloc = message
    ? `<div style="margin-top:20px;padding:14px 18px;background:#e1ebe5;border-left:3px solid #75998c;border-radius:4px;color:#60716c;font-style:italic;font-size:15px">${esc(message).replace(/\n/g, "<br>")}</div>`
    : "";
  return `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#f3f7f5">
<div style="background:#f3f7f5;padding:36px 14px;font-family:Georgia,'Times New Roman',serif">
  <div style="max-width:540px;margin:0 auto;background:#ffffff;border:1px solid #c8d6d0;border-radius:12px;overflow:hidden">
    <div style="background:#3c5a50;padding:24px;text-align:center">
      <p style="margin:0;font-size:26px;color:#f3f7f5;font-style:italic">Coline &amp; Julien</p>
      <p style="margin:8px 0 0;font-size:11px;letter-spacing:4px;color:#bcd4cc">04 . 09 . 2027</p>
    </div>
    <div style="padding:26px 30px">
      <p style="margin:0 0 14px;font-size:18px;color:#2e403a">Vous avez re&ccedil;u une r&eacute;ponse de <b>${esc(noms)}</b></p>
      <p style="margin:0 0 18px"><span style="display:inline-block;padding:5px 16px;border-radius:999px;font-size:14px;${badge}">${esc(presence)}</span></p>
      <table style="width:100%;border-collapse:collapse"><tr><td style="padding:10px 0;border-bottom:1px solid #e8efec;color:#75998c;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;width:42%;vertical-align:top">E-mail</td><td style="padding:10px 0;border-bottom:1px solid #e8efec;font-size:15px"><a href="mailto:${esc(mail)}" style="color:#3c5a50">${esc(mail)}</a></td></tr>${trs}</table>
      ${bloc}
    </div>
  </div>
  <p style="text-align:center;font-size:12px;color:#9db0a9;margin:16px 0 0">R&eacute;ponse envoy&eacute;e depuis votre faire-part</p>
</div>
</body></html>`;
}

export async function POST(req) {
  const f = await req.formData();
  const get = (k) => String(f.get(k) ?? "").trim();
  const noms = get("name"), mail = get("email"), presence = get("attendance"), message = get("message");
  if (!noms || !mail) return NextResponse.json({ error: "missing fields" }, { status: 400 });

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.RSVP_TO || user;
  if (!user || !pass || !to) return NextResponse.json({ error: "email not configured" }, { status: 500 });

  const rows = [
    ["Présence", presence],
    ["Nombre de personnes", get("guests")],
    ["Accompagnants", get("companions")],
  ];

  try {
    const t = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    await t.sendMail({
      from: `"Mariage Coline & Julien" <${user}>`,
      to,
      replyTo: mail,
      subject: `Vous avez reçu une réponse de ${noms}`,
      html: html(noms, mail, presence, rows, message).replace(/[^\x00-\x7F]/g, (c) => `&#x${(c.codePointAt(0) ?? 0).toString(16).toUpperCase()};`),
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "send failed" }, { status: 500 });
  }
}

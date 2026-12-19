# Coline & Julien — Site de mariage

Projet Next.js (App Router) avec composants React, CSS responsive et médias locaux.
Date : 4 septembre 2027.

## Démarrer le projet

1. Décompresser l'archive et ouvrir le dossier dans Visual Studio Code.
2. Installer Node.js 20.9 ou supérieur (Node 22 LTS ou 24 recommandé).
3. Dans un terminal ouvert à la racine du dossier :

```bash
npm ci
npm run dev
```

Ouvrir http://localhost:3000.

## Compiler pour la production

```bash
npm run build
npm start
```

Les dépendances ne sont pas incluses dans le ZIP : `npm ci` les installe
avec les versions du fichier `package-lock.json`.

## Structure du projet

- `app/page.jsx` : composition et ordre des sections du site.
- `app/layout.jsx` : métadonnées et page racine.
- `app/globals.css` : couleurs, polices, mise en page, responsive et animations.
- `components/Header.jsx` : navigation, menu mobile.
- `components/Hero.jsx` : couverture du site.
- `components/Invitation.jsx` : enveloppe interactive.
- `components/Countdown.jsx` : compte à rebours et téléchargement du calendrier.
- `components/MeetCouple.jsx` : présentation et photos d'enfance.
- `components/Story.jsx` : histoire et souvenirs restaurés.
- `components/Programme.jsx` : photo de fiançailles et horaires.
- `components/Venue.jsx` : lieux et nouvelles photos de la Ferme d'Auxonnettes.
- `components/Practical.jsx` : hébergements.
- `components/RSVP.jsx` : formulaire, message de remerciement et coordonnées.
- `components/FAQ.jsx`, `components/Footer.jsx` : dernières sections.
- `components/RevealAnimations.jsx` : apparition des sections au défilement.
- `public/assets/` : photos HD, illustrations florales, polices locales.

## Modifier l'animation du cachet C&J

Dans `app/globals.css`, rechercher `seal-heartbeat` et `seal-halo`.
Le cycle de 2,2 secondes reproduit deux battements successifs ; la pulsation
s'arrête lorsque l'enveloppe est ouverte et respecte le réglage de réduction
des mouvements de l'utilisateur.

Pour changer l'amplitude, modifier les valeurs `scale(1.17)` et `scale(1.12)`.
Pour modifier le rythme, changer les pourcentages des images clés et la durée
dans le sélecteur `.envelope:not(.open) .seal`.

## Formulaire RSVP

Le comportement existant est conservé : le formulaire valide les champs,
affiche le message de remerciement, prépare le contenu de la réponse et ouvre
la messagerie de l'invité lorsqu'il choisit de l'envoyer. Il propose également
de copier la réponse. Il n'envoie pas de message automatiquement et ne possède
pas de base de données. Le destinataire se trouve dans `components/RSVP.jsx`.
La date limite affichée est le 1er juillet 2027.

Pour automatiser la collecte des réponses, connecter un service de formulaire
ou créer une route API côté serveur avec une base de données / un service
d'envoi, en protégeant les données personnelles des invités.

## Confidentialité

Ce projet contient les photos et les coordonnées fournies pour le mariage.
Conserver l'archive privée et vérifier le contenu avant de publier le site sur
un hébergement accessible au public. Aucun identifiant d'hébergement ni clé
secrète n'est inclus.

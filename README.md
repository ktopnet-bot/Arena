# Spool 3.0

**Composer, chiffrer et contrôler les spools de tuyauterie à partir des isométriques.**

Application web mono-page, hors ligne, écrite en HTML/CSS/JavaScript vanilla sans dépendance. Interface française par défaut avec bascule anglaise. Auteur : **Kamel Nasralli** · Licence [MIT](LICENSE).

> Spool lit la nomenclature d'un isométrique, répartit les pièces en spools, puis calcule le poids, la surface de peinture, les soudures atelier **SW**, les soudures chantier **FW** et les **pouces à souder**. Les données restent sur l'appareil.

---

## Démarrage rapide

1. Ouvrir `index.html` dans un navigateur moderne (Chrome, Edge, Firefox, Safari).
2. Le projet de démonstration **Raffinerie Nord — Unité 4** est chargé.
3. Onglet **Créer spools** : choisir un isométrique, une pièce, une quantité ou une longueur, un numéro de spool, puis **Affecter au spool**.
4. Onglet **Assemblage / BOM** : vérifier et corriger les lignes.
5. Onglet **Soudures SW / FW** : déclarer les jonctions entre spools.
6. Onglet **Rapports** : contrôler les totaux, imprimer ou exporter.

Aucun compte, aucun serveur, aucune requête externe. L'application fonctionne en `file://` ; l'installation PWA et le cache hors ligne nécessitent `http://localhost` ou un hébergement HTTPS (GitHub Pages).

### Raccourcis
- `/` : recherche globale
- `Ctrl` / `Cmd` + `Z` : annuler la dernière action
- `Échap` : fermer une fenêtre ou le menu mobile

---

## Fonctionnalités

### Production
- Vue d'ouverture **Créer spools** : ISO/page, pièce, quantité ou longueur, n° de spool, joints auto ou imposés (0–4).
- Découpe d'un tube sur plusieurs spools avec extrémités e1/e2, longueurs de coupe et aperçu du spool.
- Affectation multiple, déplacement d'un spool vers une autre page, duplication et suppression de lignes.
- Alertes de dépassement de quantité ou de longueur, récapitulatif par spool (pièces, joints, pouces, kg).
- Couleur stable par spool et surlignage des lignes.

### Calculs
- **Tube** : `π/4 × (OD² − ID²) × densité`, OD ASME B36.10/B36.19, épaisseur selon schedule `STD, XS, XXS, 5S, 10S, 40S, 80S, 10 … 160`.
- **Raccords** : tables indicatives B16.9 (coudes LR/SR/45/3D/180, tés, réductions, fonds), B16.5 (brides WN/SO/SW/TH/BL/LJ selon classe et face), B16.11 (forgés), vannes, olets MSS SP-97, pièces libres.
- **Densités** : acier 7,85 · inox 304 7,93 · inox 316 7,98 kg/dm³.
- **Peinture** : `π × OD × longueur` pour le tube, longueur équivalente pour les raccords. Résultat en m².
- **Soudures auto** : tube 0 · coude 2 · té 3 · réduction 2 · fond 1 · bride à souder 1 · bride aveugle/lap 0 · vanne BW/SW 2 · vanne bridée 0 · olet 1. Le champ `wj` force 0 à 4 joints.
- **Pouces à souder** : joints × NPS. Té/réduction réduits : plus grand diamètre. Olet : NPS du piquage. Arrondi d'affichage sur 2 décimales.
- **Encombrements** : coude 90° LR 6" = 229 mm, té 6" = 143 mm par côté, bride WN 6" ≈ 90 mm, bride aveugle ≈ 25 mm. Autres valeurs interpolées et surchargeables (`encO`).
- **Surcharges par ligne** : `over` (kg), `overS` (m²), `encO` (mm), `wj` (0–4).
- La **boulonnerie** est conservée dans les données mais **jamais affichée** dans les vues de fabrication.

### Rapports et soudure
- Consolidation par ligne, spool, page, isométrique et projet.
- Rapports par page/spool : poids, surface, mètres de tube, joints et pouces SW/FW.
- Soudures atelier et chantier séparées, filtre ISO + page, repérage des spools reliés (`SP03 → SP04`).
- **SW + FW = total à souder.** Les FW ne sont jamais comptées dans `wj`.
- Export JSON, CSV ligne, CSV spool et classeur Excel compatible (`.xls` SpreadsheetML).

### Import & contrôle
- JSON, CSV, texte collé. PDF : message explicite et assistant par prompt IA.
- Alias de champs FR/EN (`length`, `diameter`, `class`, `quantity`, `material`…), longueurs en mm (`len_mm`), « 6 in », « DN150 », matériaux `A106` → `cs`, `316L` → `s316`, `304` → `s304`.
- Sous-types insensibles à la casse, listes imbriquées (`pages[].spools[].items[]`), texte parasite autour du JSON.
- Rapport de contrôle **complet** : corrections avec valeurs permises, lignes ignorées, spool sans soudure atelier, pièce sans spool, comparaison `bom` (> 0,2 m signalé en rouge).
- **Règle 12 m** : tout tube de plus de 12 m est coupé en parts égales ≤ 12 m, spools `SP04, SP04-B, SP04-C…`, joint FW entre les parts.
- Bouton **Copier le prompt IA** : méthode de lecture, conventions de soudure, règle 12 m, format JSON strict.

### Données & robustesse
- `localStorage` avec clé versionnée `spool.v3.db` + miroir IndexedDB (`spool-mirror`).
- Sauvegarde de secours de la version précédente.
- Projets multiples, corbeille, restauration, duplication, renommage.
- Validation des nombres avec virgule ou point, échappement de tout texte injecté en HTML.
- Annulation de 25 actions, historique de versions du projet.
- Aucune fuite de données : tout reste local.

### PWA & accessibilité
- Manifeste, service worker, icône, installation sur mobile et ordinateur, cache `spool-v3.0`.
- Interface bilingue FR/EN sans rechargement, format de nombres localisé.
- Thème clair/sombre mémorisé, cibles ≥ 44 px sur les actions principales, pas de défilement horizontal à 360 px.
- Aide intégrée : principe, mode d'emploi, définitions, conventions, hypothèses et limites.

---

## Données

Une ligne = une pièce :

```json
{
  "id": "it_xxx",
  "iso": "150-CS-31-153-2A3-HC P3",
  "spool": "SP01",
  "cat": "tube",
  "sub": "",
  "nps": 11,
  "nps2": null,
  "sch": "STD",
  "cls": 150,
  "fc": "RF",
  "len": 6.142,
  "qty": 1,
  "vend": "BW",
  "mk": "cs",
  "wj": 0,
  "over": null,
  "overS": null,
  "encO": null,
  "e1": "bride_WN",
  "e2": "coude_90lr",
  "name": "",
  "w": null
}
```

> En interne, `nps` est l'index de la table NPS (0 = 1/2"). À l'export JSON, `nps` est converti en pouces pour rester lisible et réimportable par d'autres outils. Les imports acceptent les deux conventions.

### Format d'import minimal

```json
{
  "items": [
    { "iso": "150-CS-31-153-2A3-HC P3", "spool": "SP01", "cat": "pipe", "nps": "6 in", "sch": "STD", "length": 6142, "material": "A106", "wj": 0 }
  ],
  "bom": { "150-CS-31-153-2A3-HC P3": 6.142 }
}
```

Un jeu de démonstration est fourni : [`spool_import_v3.json`](spool_import_v3.json) — 22 spools et 55 soudures atelier attendues.

Les clés d'un projet : `items`, `fw`, `name`, `code`, `client`, `rev`, `author`, `history`, `createdAt`, `updatedAt`.

---

## Installation sur GitHub Pages

1. Déposer tous les fichiers de ce dossier à la racine du dépôt (ou dans `docs/`).
2. Dépôt → **Settings** → **Pages** → *Deploy from a branch*.
3. Branche `main`, dossier `/ (root)` ou `/docs`, puis **Save**.
4. Ouvrir l'URL publiée. Le service worker s'installe après le premier chargement.
5. Sur mobile : menu du navigateur → **Installer l'application** / **Ajouter à l'écran d'accueil**.

> Le service worker ne s'enregistre pas depuis `file://`. Un simple double-clic sur `index.html` reste parfaitement fonctionnel pour la saisie et les exports locaux.

### Mise à jour d'une livraison
1. Incrémenter la version visible (un seul chiffre après la virgule, ex. `3.0`).
2. Mettre à jour `CHANGELOG.md`, `README.md` et le nom du cache dans `sw.js` (`spool-v3.0`).
3. Publier, puis forcer le rechargement du service worker si nécessaire (*DevTools → Application → Service Workers → Update*).

---

## Fichiers

```
index.html               application complète (UI + moteur + stockage)
manifest.webmanifest     manifeste PWA
sw.js                    service worker — cache spool-v3.0
icon.svg                 icône 192 / 512 / maskable / apple-touch
spool_import_v3.json     exemple d'import (22 spools, 55 SW)
tests/spool.spec.js      tests Playwright (calculs, import, BOM, mobile, FR/EN)
README.md                ce document
CHANGELOG.md             historique 1.0 → 3.0
LICENSE                  MIT
```

Aucun build, aucun `npm install` pour utiliser l'application.

---

## Valeurs de référence (contrôles)

| Élément | Formule / hypothèse | Valeur |
|---|---|---|
| Tube 6" STD, 1 m | OD 168,3 mm · e 7,11 mm · acier 7,85 | **28,26 kg** |
| Coude 6" 90° LR | table indicative B16.9 | **15,50 kg** |
| Bride WN 6" 150# RF | table indicative B16.5 | **12,80 kg** |
| Encombrement coude 6" 90° LR | B16.9 | **229 mm** |
| Encombrement té 6" | B16.9, par côté | **143 mm** |
| Surface tube 6" × 1 m | π × 0,1683 × 1 | **0,529 m²** |

Ces valeurs sont **indicatives** et destinées à la préparation, pas au dimensionnement mécanique. Les coefficients de raccords et de vannes doivent être confrontés aux tables fournisseur. Toute valeur peut être remplacée par une surcharge de ligne.

---

## Tests

Un script Playwright est fourni. Il n'est pas nécessaire pour utiliser l'application.

```bash
npm init -y
npm i -D @playwright/test
npx playwright install chromium
npx playwright test tests/spool.spec.js --reporter=line
```

Le script vérifie :
- les trois poids de référence ;
- l'import du jeu de démonstration : 22 spools, 55 SW, aucun avertissement inattendu ;
- l'import d'un JSON « mal formé » (alias anglais, mm, majuscules) sans exception, avec corrections signalées ;
- la comparaison `bom` (écart > 0,2 m) ;
- l'absence de défilement horizontal à 360 px ;
- la bascule FR/EN et la persistance du projet.

Les tests supposent que l'application est servie à la racine (`http://localhost:4173/`). Exemple :

```bash
npx http-server . -p 4173
# puis, dans un autre terminal :
npx playwright test tests/spool.spec.js --reporter=line
```

---

## Hypothèses & limites

- Les tables ASME et les poids de vannes sont **indicatifs** ; ils ne remplacent pas les tables certifiées d'un fournisseur.
- La boulonnerie et les joints d'étanchéité ne sont pas affichés.
- Le scanner d'isométrique est une **démonstration visuelle** : il ne réalise pas d'OCR PDF autonome. Pour un PDF réel, utilisez le prompt IA avec Claude ou importez un JSON/CSV préparé.
- La règle 12 m est appliquée à l'import et à la répartition manuelle des tubes ; elle ne prétend pas remplacer une étude de transport ou de manutention.
- Les valeurs d'encombrement servent à la longueur nette indicative ; les tolérances de fabrication restent à valider par le bureau d'études.

---

## Auteur & licence

**Kamel Nasralli** — ingénieur tuyauterie.
**MIT License** © 2026. Utilisation, modification, distribution et usage commercial libres, avec conservation de la notice de copyright.

« Spool » est une application autonome. Elle n'est affiliée ni à ASME ni à un fournisseur de composants.

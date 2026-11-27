# Spool 3.1 — Préparation de spools de tuyauterie

Application HTML/JavaScript locale, en français/anglais, conçue pour GitHub Pages et l’utilisation hors connexion après première mise en cache. Auteur : Kamel Nasralli. Licence : MIT (voir `LICENSE`).

## Démarrage
1. Décompresser l’archive.
2. Publier le contenu du dossier sur GitHub Pages, ou ouvrir `index.html` pour les fonctions locales de base.
3. Créer un projet, saisir/importer les lignes, puis consulter les onglets Assemblage, Rapport et Soudure.
4. Dans Rapport, cliquer sur **Export Excel .xlsx** pour générer un classeur multi-feuilles.
5. Dans Scanner, sélectionner des PDF/JPG/PNG. Voir `engines/README.md` pour activer les moteurs PDF/OCR hors connexion.

## Export Excel
Le fichier `.xlsx` est un classeur Office Open XML généré localement. Feuilles : `Nomenclature`, `Synthèse spools`, `Soudures chantier`, `Contrôles`. Les valeurs numériques sont exportées comme nombres Excel.

## Scanner : transparence sur les moteurs
L’interface du scanner est intégrée. L’extraction PDF et l’OCR nécessitent les distributions locales PDF.js et Tesseract.js dans `vendor/`. Elles ne sont pas incluses dans cette archive, car l’environnement de création n’avait pas d’accès réseau. Aucun CDN n’est appelé. Sans les moteurs, l’aperçu PDF natif et l’affichage des images restent disponibles.

L’OCR ne certifie pas la reconnaissance des symboles de soudure ni l’affectation des pièces aux spools. Vérifier chaque résultat sur le dessin original.

## Calculs et limites
- Tube : poids théorique à partir du diamètre extérieur, de l’épaisseur disponible dans la table locale et de la densité matériau.
- Peinture : surface estimée selon la géométrie disponible.
- Raccords, brides, vannes et pièces libres : plusieurs masses sont indicatives ou nécessitent une masse/surface imposée. Ce prototype ne remplace pas les tables normatives complètes ni les fiches fabricants.
- Les résultats doivent être vérifiés avant utilisation pour achat, fabrication ou contrôle qualité.

## Fichiers
- `index.html` : application principale.
- `manifest.webmanifest`, `sw.js`, `icons/`, `favicon.svg` : PWA.
- `spool_import_v3.json` : exemple d’import.
- `tests.js` : contrôles de structure basiques, pas une validation industrielle complète.
- `engines/README.md` : installation des moteurs PDF/OCR.

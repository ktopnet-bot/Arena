# CHANGELOG

## 3.1.0
- Ajout d’un onglet Scanner PDF / images avec aperçu local, extraction du texte PDF via PDF.js si le moteur local est installé, OCR via Tesseract.js si ses moteurs locaux sont installés.
- Ajout de l’export Excel réel `.xlsx` sans dépendance externe, avec feuilles Nomenclature, Synthèse spools, Soudures chantier et Contrôles.
- Migration automatique des projets enregistrés sous la clé locale Spool 3.0.
- Ajout des fichiers PWA : manifest, service worker, favicon et icônes.
- Les moteurs PDF/OCR ne sont pas inclus dans cette archive faute d’accès réseau lors de la génération ; voir `engines/README.md`.
- Les masses de composants et l’interprétation des symboles restent à vérifier selon les normes contractuelles et les plans.

## 3.0.0
- Première version du prototype de préparation de spools.

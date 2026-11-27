# Journal des modifications — Spool

Toutes les versions notables de **Spool**. Application mono-page hors ligne de préparation de spools de tuyauterie.
Auteur : **Kamel Nasralli** · Licence MIT.

## 3.0 — 2026

### Ajouté
- Refonte complète de l'interface, mobile d'abord, thème clair/sombre, cibles tactiles de 44 px.
- Moteur de calcul séparé des tables : tube ASME B36.10/B36.19, raccords B16.9, brides B16.5, forgés B16.11, olets MSS SP-97 (valeurs indicatives surchargeables).
- Vue **Créer spools** : sélection isométrique/page, liste de pièces, quantité ou longueur, n° de spool, découpe d'un tube sur plusieurs spools, extrémités, joints ajustables (auto, 0–4), affectation multiple, déplacement vers une autre page, récapitulatif par spool.
- Vue **Assemblage / BOM** : ajout, édition, duplication, suppression, annulation, filtres ISO/page/spool/catégorie/recherche, poids, peinture et totaux.
- Vue **Rapports** : consolidation par isométrique, page et spool (kg, m², tube m, SW, FW, pouces), graphiques et impression.
- Vue **Soudures** : SW atelier et FW chantier, calcul automatique, filtre ISO + page, FW entre spools repérables et éditables, SW + FW = total, méthode de calcul.
- Import tolérant JSON/CSV : alias FR/EN, mm, DN, « 6 in », matériaux A106/316L/304, sous-types insensibles à la casse, structures imbriquées, texte parasite.
- Rapport de contrôle complet avant import : corrections, lignes ignorées, spools sans SW, pièces sans spool, comparaison bom (> 0,2 m en rouge).
- Règle des 12 m : découpe automatique en parts égales et joint FW intercalaire.
- Prompt IA prêt pour Claude (lecture d'isométrique + JSON strict).
- Exports JSON de projet, CSV par ligne, CSV par spool et classeur Excel compatible (.xls).
- Projets multiples : création, ouverture, renommage, duplication, corbeille, restauration.
- Sauvegarde localStorage + miroir IndexedDB, sauvegarde de secours, récupération, historique de versions, annulation (25 actions).
- Interface bilingue FR/EN sans rechargement, nombres localisés, aide et définitions.
- PWA installable : manifeste, service worker, icônes, cache hors ligne `spool-v3.0`.
- Scanner d'isométriques optionnel avec repères déplaçables et transfert vers l'import.
- Script de tests Playwright et jeu d'exemple `spool_import_v3.json`.

### Modifié
- Poids, surfaces et pouces sont désormais calculés au niveau de la ligne puis consolidés par spool, page, ISO et projet.
- La boulonnerie reste stockée mais n'est jamais affichée dans les vues de fabrication.

### Notes
- Les tables ASME incluses sont **indicatives**. Toute valeur peut être surchargée par ligne (`over`, `overS`, `encO`, `wj`).
- Cache du service worker : `spool-v3.0`.

## 2.0 — 2025
- Import JSON/CSV tolérant et rapport de contrôle.
- Notion de FW inter-spools et de total SW + FW.
- Support des isométriques multi-pages et des lignes avec page `P<n>`.
- Exports CSV par ligne et par spool.
- Aide intégrée et définitions.

## 1.0 — 2024
- Première version : saisie d'une liste de matériel, affectation simple aux spools.
- Poids indicatif du tube, comptage des joints de raccords.
- Export texte de la nomenclature.
- Stockage local du projet unique.

---

Chaque livraison incrémente le nom du cache de `sw.js` et met à jour ce journal ainsi que le README.

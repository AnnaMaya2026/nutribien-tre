# Corrections demandées
- [x] Redéployer les 17 fonctions depuis main ; déploiements confirmés, comparaison des versions antérieures indisponible.
- [x] Vérifier le déclenchement de weekly-report-batch en lecture seule : deux tâches pg_cron actives, dimanche à 18 h et 19 h UTC.
- [x] Créer api_usage et increment_api_usage, vérifier sécurité et types, tester 1 puis 2 dans une transaction annulée ; rattachement aux profils pour respecter les contraintes des tables gérées.
- [x] Favoriser les ingrédients crus/secs uniquement dans les fiches recettes ; trois cas demandés et deux protections supplémentaires vérifiés, 79 tests réussis sans modifier les tests existants, compilation automatique réussie.
- [x] Partager le choix de fréquence entre les deux dialogues de complément ; les trois modes ont été enregistrés et relus dans l'écran connecté, puis les compléments temporaires supprimés.
- [x] Permettre la répartition d'une dose depuis un complément actif sans périodicité ; limites et mise à jour vérifiées, sans changer le calcul.
- [x] Aucun import de SupplementPhotoDialog ; vérification TypeScript sans erreur, 74 tests réussis, affichage ordinateur/téléphone vérifié.
- [x] Centraliser l'objectif de fibres à 30 g aux endroits indiqués.
- [x] Corriger l'attendu des glucides à 164 g, sans modifier le calcul.
- [x] Écran blanc non reproduit : accueil public et connecté vérifiés après chargement neuf et rechargement, sans erreur React ; aucune modification applicative justifiée.
- [x] Vérification automatique de l'aperçu réussie et 68 tests réussis ; affichage de la ration vérifié en session connectée.
# Vitamine K uniquement
- [x] Faire approuver les requêtes de correction ciblées ; retirer les deux défauts 0, vérifiés dans la base.
- [ ] Corriger les valeurs CIQUAL : attend le fichier source et les INSERT approuvés.
- [x] Conserver NULL à l’enregistrement et lors des changements de quantité pour les liens CIQUAL explicites.
- [ ] Recalculer l’historique explicitement lié : attend la correction CIQUAL depuis le fichier source.
- [x] Afficher les données manquantes au bilan sans alerte de manque K ; 132 tests réussis, construction automatique sans erreur.
- [ ] Vérifier le bilan en session connectée : création du compte de test refusée par l’utilisatrice.

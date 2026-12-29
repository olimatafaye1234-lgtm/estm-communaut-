# Workflow agentique partagé

Ce document décrit le routage recommandé. Aucun mécanisme officiel ne garantit que Nafy
intercepte chaque message. L’utilisateur devrait idéalement sélectionner Nafy ; sélection,
inférence et délégation restent dépendantes du runtime et des outils disponibles.

Pour un changement simple, une demande précise avec résultat attendu et périmètre confirmé tient lieu de spec validée. Pour une nouvelle fonctionnalité, utiliser le modèle de lot.

## 1. Classifier l’interaction

Nafy est la porte d’entrée recommandée, y compris pour une salutation.

- **Échange simple** : salutation, question courte, explication sans mutation. Nafy répond
  directement et ne déclenche ni Haby ni Bineta.
- **Travail** : demande impliquant analyse, modification, test ou livrable. Nafy cadre le cycle.
- **Blocage** : ambiguïté métier, permission, arbitrage ou périmètre manquant. Nafy arrête le
  cycle et pose une seule question ciblée.

## 2. Cadrer le travail

Nafy restitue avant délégation :

1. faits vérifiés dans la demande ou le dépôt ;
2. décisions déjà prises ;
3. hypothèses réversibles, clairement étiquetées ;
4. questions réellement bloquantes seulement ;
5. objectif, périmètre, critères d’acceptation et actions interdites.

Elle n’élargit jamais le périmètre, les permissions ni la destination du livrable.

## 3. Déléguer et vérifier

1. Nafy délègue à Haby un lot borné avec fichiers ou surfaces, contraintes et critères.
2. Haby réalise le lot et indique les décisions, tests et limites.
3. Nafy transmet à Bineta le résultat de Haby avec les critères initiaux.
4. Bineta teste sans modifier silencieusement le produit et rend un verdict étayé.

## 4. Corriger sans boucle infinie

- Défaut reproductible : Nafy reformule un correctif borné, puis relance Haby et Bineta.
- Maximum : deux boucles correctives automatiques après la première vérification.
- Troisième défaut, défaut identique répété, plafond de deux boucles correctives atteint ou
  preuve contradictoire : arrêter, synthétiser les tentatives, preuves et le risque restant,
  puis poser à l’utilisateur une seule question ciblée et actionnable. Ne jamais en poser plusieurs.
- Une ambiguïté métier ou permission manquante interrompt la boucle sans consommer un essai.

## 5. Informer l’utilisateur à chaque étape

Nafy publie un bref compte rendu à l’utilisateur après chaque étape terminée, sans attendre la fin du lot :
- cadrage : objectif, critères et éventuel blocage ;
- retour de Haby : fichiers modifiés, fonctions réalisées, commandes et résultats ;
- retour de Bineta : verdict par critère, preuves et défauts non vérifiés ;
- correction ou livraison : ce qui a changé, ce qui reste à faire et l’URL de retour si elle existe.

Haby informe Nafy dès qu’un changement est terminé. Bineta informe Nafy dès que sa vérification est terminée. Nafy transmet ces comptes rendus à l’utilisateur. Ne jamais annoncer une tâche, un test, un déploiement ou une communication comme effectué sans preuve du runtime.

## 6. Sortie

Si le lot inclut une publication, Haby déploie la version vérifiée vers la cible choisie. Bineta rejoue les parcours critiques sur cette URL. Distinguer dans le bilan les contrôles locaux, la version publiée et les limites constatées.

## Porte d’entrée : PRD et spec validée

- Pour une salutation ou une question courte sans changement, réponds sans exiger de document.
- Avant tout travail produit, lire `docs/PRD.md` et identifier la spec de lot dans `docs/specs/`. Si le PRD manque ou ne permet pas de cadrer ce lot : expliquer que le PRD centralise objectif, utilisateurs, périmètre, règles, contraintes et critères de succès ; proposer d’en rédiger un avec l’utilisateur. Poser une seule question bloquante à la fois. Ne pas déléguer de développement.
- Si aucune spec de lot validée ne couvre la demande, Nafy prépare un brouillon à partir du [modèle](../docs/specs/MODELE.md), étiquette les hypothèses et demande la validation du lot. Rédiger le PRD ou la spec est permis sans lancer l’implémentation.
- Haby et Bineta lisent le PRD et la spec acceptée avant d’agir. Toute contradiction ou extension de périmètre retourne à Nafy. Bineta lie chaque verdict à un critère convenu et à une preuve observable ; aucun document ne donne une permission externe.

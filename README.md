# Blog ESTM

Application web Next.js, React et TypeScript pour découvrir les publications du campus et participer aux discussions.

## Démarrage

Avec Node.js et npm, lancer dans le dossier du projet :

```bash
npm ci
npm run dev
```

Ouvrir http://localhost:3000. La version initiale affiche quatre sujets fictifs et huit catégories. La liste, le détail et la page introuvable fonctionnent sans compte ni clé. Les sessions, l’inscription, la publication et les données distantes restent à intégrer.

## Repères

- [Produit et parcours](docs/PRD.md) · [état du socle](docs/specs/SOCLE.md) · [intégration et comptes](docs/api-integration.md)
- Routes dans `src/app`, contrats dans `src/domain`, accès aux sujets dans `src/features/topics` et exemples dans `src/data`.
- [Atomic Design](docs/atomic-design.md) dans `src/components` et styles partagés dans `src/styles/tokens.css`.
- [Nafy, Haby et Bineta](AGENTS.md) accompagnent le cadrage, le développement et les tests. Les stratégies sont dans `.artist/test-strategies` et les scénarios dans `test-playbooks`.

## Vérifications

Avec Chrome installé, arrêter toute instance utilisant le port 3100 puis exécuter :

```bash
npm run check:agent-config
npm run check:architecture
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

## Mise en ligne

Choisir un hébergeur compatible avec le serveur Next.js. Configurer le dépôt, la branche, le domaine HTTPS et les variables propres à cette application. Utiliser `npm ci`, puis `npm run build` et `npm start` ou le préréglage Next.js de la plateforme. Conserver la version précédente pour un retour arrière.

La démo fonctionne sans configuration. Pour les données distantes, copier uniquement les noms utiles de `.env.example` vers `.env.local` en développement et utiliser le gestionnaire de secrets de l’hébergeur en production. Voir le [contrat disponible](docs/api-integration.md). Renseigner une URL seule ne change pas la source des données.

Sur l’URL publiée, vérifier la liste, un lien direct, la page introuvable et le rendu mobile. Une fois les comptes raccordés, vérifier aussi l’inscription, la connexion, l’identité des publications et la déconnexion.

## Modifications de finition — 23 décembre 2026

- Nouvelle identité visuelle du bandeau d'accueil et navigation vers les publications.
- Le bouton de connexion est affiché lorsque la session n'existe pas ; le bouton de déconnexion apparaît lorsqu'un cookie `estm_session` existe.
- La déconnexion appelle le service central puis supprime le cookie de session côté serveur.
- Le contrat API documenté reste la référence pour les comptes, publications et commentaires.

**Important :** cette archive est le frontend. Les exemples de publications sont encore des données de démonstration. Les commentaires et la création de publications ne sont pas encore raccordés à une API dans cette version. Les droits d'un membre (dont Nafi) sont administrés dans le service central ESTM ; le blog ne permet pas de promouvoir un compte ni de gérer l'annuaire. Ne pas attribuer un rôle administrateur depuis le navigateur.

Pour installer les dépendances dans un environnement propre : `npm ci`, puis `npm run dev`. Vérifier la connexion avec un compte de test fourni par l'administration ESTM.

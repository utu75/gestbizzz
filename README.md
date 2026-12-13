# Here are your Instructions


## Identifiants de démonstration

Aucun identifiant n'est écrit dans le code. La connexion admin de démonstration
lit deux variables d'environnement, à placer dans `frontend/.env` (ignoré par Git) :

- `REACT_APP_DEMO_ADMIN_EMAIL`
- `REACT_APP_DEMO_ADMIN_PASSWORD`

Vides ou absentes : la connexion admin de démo est désactivée. Toute variable
`REACT_APP_*` est intégrée au bundle navigateur : ce n'est pas une authentification.

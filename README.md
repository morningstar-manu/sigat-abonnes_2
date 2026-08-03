# SIGAT — Gestion des Abonnés Télécoms

Système Intégré de Gestion des Abonnés Télécoms pour la Police Nationale (République Centrafricaine).

Application Next.js (App Router) découpée en modules pour la scalabilité.

## Architecture

```
app/                  # App Router (page, layout)
app-shell/            # Shell applicatif (session, nav, sync)
features/             # Modules métier
  auth/               # Connexion police / opérateur
  dashboard/
  recherche/
  fiche/
  requisitions/
  signalements/
  import/
  surveillance/
  journal/
  rapports/
  admin/
  operateur/          # Espace opérateurs télécoms
components/
  brand/              # Emblèmes, logos, drapeau
  ui/                 # Primitives UI partagées
  badges/
lib/
  theme/              # Palette
  constants/          # Rôles, opérateurs, domaines
  utils/              # Auth, CSV, MRZ, validation
  seed/               # Données de démonstration
  assets/             # Logos (data-URI)
```

## Démarrage local

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

### Comptes de démo

| Login | Mot de passe | Rôle |
|-------|--------------|------|
| `admin` | `admin123` | Administrateur police |
| `opj` | `opj123` | Officier de Police Judiciaire |
| `consult` | `consult123` | Consultation |
| `orange` | `orange123` | Opérateur Orange |
| `telecel` | `telecel123` | Opérateur Telecel |
| `moov` | `moov123` | Opérateur Moov |

## Scripts

- `npm run dev` — développement
- `npm run build` — build production
- `npm start` — serveur production

## Déploiement

Projet prévu pour Vercel (Next.js). Aucune variable d'environnement requise pour la maquette actuelle (données en mémoire / stockage navigateur).

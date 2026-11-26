# Guide Google & SEO — Dépannage Maz

Ce guide complète le site dans le dossier `docs/`. Objectif : apparaître sur Google Maps et dans les recherches du type **« dépannage + votre ville »**.

---

## 1. Remplir vos infos sur le site (obligatoire)

Ouvrez `docs/config.js` et remplacez :

| Champ | Exemple |
|--------|---------|
| `phone` / `phoneHref` | `06 12 34 56 78` / `tel:+33612345678` |
| `whatsapp` | `33612345678` (sans + ni espaces) |
| `email` | votre vraie adresse |
| `address` | rue, ville, code postal, département |
| `zones` | liste des villes / secteurs couverts |
| `siteUrl` | URL finale une fois le site en ligne |

**Règle d’or NAP** : le **N**om, l’**A**dresse et le **P**hone doivent être **identiques** sur le site, la fiche Google et vos réseaux.

---

## 2. Publier le site en ligne

Le dossier `docs/` est prêt à être hébergé tel quel (HTML statique).

### Option simple — Netlify Drop

1. Créez un compte sur [netlify.com](https://www.netlify.com/)
2. Allez dans **Sites → Add new site → Deploy manually**
3. Glissez-déposez le dossier `docs/`
4. Notez l’URL (ex. `https://quelquechose.netlify.app`)
5. Plus tard : branchez un nom de domaine (`depannage-maz.fr`)

### Autres options

- **Vercel** : import du dossier / dépôt Git
- **OVH / Hostinger / o2switch** : upload FTP du contenu de `docs/` à la racine web

Après publication, mettez à jour `siteUrl` dans `config.js` **et** les balises `canonical` / Open Graph / `sitemap.xml` / `robots.txt` avec la vraie URL (remplacez `https://www.depannage-maz.fr`).

---

## 3. Créer la fiche Google Business (Google Maps)

Lien officiel : [https://business.google.com](https://business.google.com)

1. Connectez-vous avec un compte Google pro
2. **Ajouter votre entreprise** → nom exact : **Dépannage Maz**
3. Catégorie principale : **Service de dépannage** ou **Remorquage de véhicules**  
   (ajoutez les deux si possible : une principale + secondaires)
4. Indiquez si vous avez une adresse physique ou une **zone de service** (idéal pour un dépanneur mobile)
5. Téléphone = **le même** que dans `config.js`
6. Site web = URL du site publié
7. Horaires : **24h/24** ou vos vrais créneaux
8. Validez la fiche (SMS, appel, carte postale ou e-mail selon les propositions Google)

### Photos à ajouter (fort impact)

- Logo (fichier `docs/assets/logo.png`)
- Véhicule / dépanneuse
- Interventions (avec accord client)
- Photo de couverture sombre + orange pour coller à la marque

### Description fiche (à coller / adapter)

> Dépannage Maz — dépannage automobile et remorquage 24h/24 et 7j/7. Intervention rapide pour panne, accident, batterie, crevaison et ouverture de porte. Zone : [votre ville et environs]. Appelez [votre numéro].

Mots-clés naturels à inclure : *dépannage*, *remorquage*, *assistance routière*, *nom de votre ville*.

---

## 4. Google Search Console

1. Allez sur [https://search.google.com/search-console](https://search.google.com/search-console)
2. Ajoutez la propriété (domaine ou préfixe URL)
3. Validez (DNS ou fichier HTML selon l’hébergeur)
4. **Sitemaps** → soumettez : `https://VOTRE-DOMAINE/sitemap.xml`
5. Vérifiez qu’il n’y a pas d’erreurs d’exploration

---

## 5. Checklist SEO local (après mise en ligne)

- [ ] Téléphone cliquable partout (site + Google)
- [ ] NAP identique partout
- [ ] Fiche Google vérifiée et complète
- [ ] 10+ photos sur la fiche
- [ ] Sitemap soumis dans Search Console
- [ ] Titres pages avec ville : ex. « Dépannage Maz — Dépannage [Ville] 24h/24 »
- [ ] Demander des **avis Google** après chaque intervention (lien court depuis la fiche)
- [ ] Publier 1 post Google / semaine (promo, dispo, conseil panne)
- [ ] Pages Facebook / Instagram avec le même nom + lien site (signal de cohérence)

### Requêtes cibles (exemples)

- dépannage [ville]
- remorquage [ville]
- dépanneuse 24h [ville]
- assistance routière [département]

Quand vous aurez la ville exacte, mettez-la dans les `title` / `description` HTML et dans `zones` du config.

---

## 6. Avis clients (très important pour un dépanneur)

1. Sur la fiche Google → **Partager l’avis** → copier le lien
2. Envoyez le lien par SMS après intervention
3. Répondez à **tous** les avis (positifs et négatifs), poliment et rapidement

---

## 7. Ce que le site fait déjà pour vous

- Pages Accueil, Services, Zone, Contact + mentions légales
- Meta title / description / Open Graph
- Données structurées **LocalBusiness** (JSON-LD)
- `robots.txt` + `sitemap.xml`
- Bouton d’appel sticky sur mobile
- Identité visuelle noir / orange alignée sur le logo

---

## 8. Prévisualiser le site en local

Double-cliquez `docs/index.html` ou, dans un terminal :

```bash
cd "site"
# Python
python -m http.server 8080
# puis ouvrez http://localhost:8080
```

---

## Besoin d’aide ensuite ?

Envoyez : **ville**, **téléphone**, **liste des communes**, **SIRET** — on pourra remplacer tous les placeholders et ajuster les textes SEO ville par ville.

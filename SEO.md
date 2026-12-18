# SEO — Genkumo

Inventaire et feuille de route pour le site one-page `https://genkumo.fr` (React + Vite + snappy-prerender).

Ce document décrit ce qui est déjà en place, ce qu’il manque, et comment combler chaque écart. Il ne remplace pas l’implémentation.

---

## 1. Contexte

- **Type de site** : one-page portfolio / vitrine freelance
- **Stack** : React 19, Vite 7, `snappy-prerender`
- **URL canonique cible** : `https://genkumo.fr/`
- **Limite SEO d’une one-page** : un thème principal et un petit cluster de mots-clés proches. Viser une intention commerciale claire (ex. « développeur web freelance », « création site web sur mesure ») plutôt qu’un large volume de requêtes.

---

## 2. Ce qui est déjà en place

### Pré-rendu (snappy-prerender)

- Plugin branché dans `vite.config.ts` via `snappy(snappyConfig)`
- Config dans `snappy.config.js` : route `/`, `framework: "react"`, `siteUrl: "https://genkumo.fr"`, `siteName: "Genkumo"`
- Au `npm run build`, le HTML de `dist/index.html` contient le contenu React hydraté (sections + texte des modales projets dans des `<dialog>`)
- C’est le levier principal pour les crawlers et les aperçus sociaux basés sur le HTML brut

### Title et meta description

Fichier : `index.html`

- Title actuel : `Genkumo — Développeur web freelance`
- Meta description présente (bénéfice + offre + cible) :

  > Du design au déploiement, une seule main sur votre projet. Sites sur mesure, CMS personnalisés et applications fullstack pour indépendants et petites structures.

### Open Graph et Twitter (partiel, générés au build)

- `ogTags: true` dans `snappy.config.js`
- Après build, snappy injecte typiquement : `og:title`, `og:description`, `og:type`, `og:url`, `og:site_name`, et une Twitter Card
- **Pas** d’`og:image` / `twitter:image` aujourd’hui
- Twitter Card en `summary` (pas `summary_large_image`)

### Sitemap

- `sitemap: true` dans `snappy.config.js`
- Généré au build : `dist/sitemap.xml` avec `https://genkumo.fr/`
- Pas de fichier source dans `public/` (génération automatique)

### Images

- Formats WebP dans `src/assets/images/` (`hero_cloud.webp`, `logo.webp`, `sariblog.webp`, `herve.webp`, etc.)
- Noms descriptifs (pas de `DSC_0052.jpg`)
- Hero : `fetchPriority="high"` sur l’image LCP principale

### Polices

- Preload des woff2 critiques dans `index.html` (DM Sans regular, DM Serif regular + italic)
- `font-display: swap` sur tous les `@font-face` dans `src/index.css`

### Accessibilité / motion

- Parallaxe désactivée si `prefers-reduced-motion: reduce` (`src/hooks/useParallaxLayers.ts`)
- Animations conditionnelles dans plusieurs CSS (Header, ProjectCard, CtaSection)

### Contenu éditorial (partiel)

| Zone | Fichiers | État |
|------|----------|------|
| Hero | `src/components/organisms/HeroSection.tsx` | Accroche / slogans, peu de volume indexable |
| Services | `src/data/services.ts` | Phrases complètes orientées bénéfice |
| Projets | `src/data/projects.ts` | Structure riche : besoin / construit / résultat, stack, highlights — indexable via dialogs prerendus |
| Méthode | `src/data/method.ts` | Process clair ; placeholder `[durée]` à finaliser |
| À propos | `src/components/organisms/AboutSection.tsx` | Bio courte (reconversion, remote France) ; pas de nom ni portrait |

### Contact

- Email seul : `contact@genkumo.fr` (`src/data/links.ts`)
- Pas de liens LinkedIn / GitHub dans l’UI
- Mentions légales : lien footer vers `#` (placeholder)

---

## 3. Ce qu’il faudrait ajouter (par priorité)

1. Valider le HTML prerendu (view-source / `dist/index.html`)
2. Image Open Graph + `twitter:card` = `summary_large_image`
3. Balise `canonical`
4. `public/robots.txt` (avec pointeur Sitemap)
5. Title keyword-first + meta description type extrait SERP
6. JSON-LD (`ProfessionalService` / `Person`)
7. E-E-A-T : nom réel, photo, LinkedIn/GitHub, mentions légales
8. Contenu éditorial (hero / about, mot-clé principal, preuves)
9. Validations externes (PageSpeed, Rich Results, validateur OG)

Le pré-rendu et le sitemap ne sont **plus** à « mettre en place » : ils sont déjà câblés. La priorité est de compléter les métadonnées manquantes et l’identité.

---

## 4. Comment faire

### 4.1 Valider le pré-rendu

1. `npm run build`
2. Ouvrir `dist/index.html` (ou view-source en prod après deploy)
3. Vérifier que le texte des sections et des projets apparaît dans le HTML sans JavaScript
4. Noter les warnings snappy (ex. `missing-canonical`)

### 4.2 Canonical

Snappy signale déjà l’absence de canonical au build.

Ajouter dans le `<head>` de `index.html` :

```html
<link rel="canonical" href="https://genkumo.fr/" />
```

Vérifier après build que la balise est bien présente dans `dist/index.html` (et qu’elle n’est pas dupliquée).

### 4.3 robots.txt

Créer `public/robots.txt` (Vite le copie tel quel dans `dist/`) :

```txt
User-agent: *
Allow: /

Sitemap: https://genkumo.fr/sitemap.xml
```

Le `sitemap.xml` reste généré par snappy au build ; robots n’a qu’à le pointer.

### 4.4 Open Graph image + Twitter large

1. Créer une image **1200×630 px**, idéalement &lt; 300 Ko (WebP ou JPEG)
2. La servir en URL absolue, par ex. `https://genkumo.fr/og-image.jpg` (fichier dans `public/og-image.jpg` ou équivalent)
3. S’assurer que les balises suivantes sont dans le HTML final :

```html
<meta property="og:image" content="https://genkumo.fr/og-image.jpg" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="https://genkumo.fr/og-image.jpg" />
```

**Attention** : snappy génère déjà des balises OG (`ogTags: true`). Après ajout, vérifier dans `dist/index.html` qu’il n’y a pas de doublons contradictoires (deux `twitter:card`, etc.). Si snappy écrase ou ignore des meta manuelles, brancher l’image via la config / options du plugin plutôt que de dupliquer à la main.

Vérifier avec un validateur Open Graph (Facebook Sharing Debugger, LinkedIn Post Inspector, ou équivalent).

### 4.5 Title et meta description

Fichier : `index.html`

**Title** — mot-clé principal en premier, marque ensuite, &lt; 60 caractères. Exemple :

```html
<title>Développeur Web Freelance | Genkumo</title>
```

**Meta description** — comme un extrait de résultat de recherche (120–155 caractères) : spécialité + pour qui + différenciateur. Exemple de direction :

```html
<meta
  name="description"
  content="Développeur web freelance : sites sur mesure, CMS et apps fullstack. Un seul interlocuteur, du design au déploiement, pour indépendants et petites structures."
/>
```

Aligner ensuite le H1 / le hero pour que la promesse visible reste cohérente avec ces balises (sans bourrage de mots-clés).

### 4.6 JSON-LD

Ajouter un script dans le `<head>` de `index.html` (ou injecté de façon à survivre au build) :

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Genkumo",
  "description": "Développeur web freelance spécialisé dans la création de sites sur mesure et d'applications fullstack.",
  "url": "https://genkumo.fr/",
  "areaServed": "FR",
  "email": "contact@genkumo.fr",
  "founder": {
    "@type": "Person",
    "name": "Ton Nom"
  }
}
</script>
```

Remplacer `Ton Nom` par le vrai nom. Optionnel : ajouter `sameAs` (LinkedIn, GitHub) une fois les profils liés.

Valider avec le [Rich Results Test](https://search.google.com/test/rich-results) de Google.

### 4.7 E-E-A-T (confiance)

| Action | Où |
|--------|-----|
| Afficher le vrai nom + bio un peu plus détaillée | `src/components/organisms/AboutSection.tsx` |
| Remplacer le logo-only par un portrait (avec `alt` descriptif) | même section + asset dans `src/assets/images/` |
| Ajouter LinkedIn / GitHub | `src/data/links.ts` + Header ou Footer |
| Remplir les mentions légales | `src/components/organisms/Footer.tsx` (lien `#` aujourd’hui) |
| Finaliser le placeholder `[durée]` | `src/data/method.ts` |
| Cohérence externe | Profils LinkedIn / GitHub pointent vers `https://genkumo.fr` |

Les projets sont déjà bien structurés pour l’expertise technique ; renforcer surtout les **résultats** (en ligne, impact, délais) quand c’est possible.

### 4.8 Contenu éditorial

- Choisir **un mot-clé principal** + 2–3 variantes proches
- Densifier le hero et l’à-propos avec des phrases complètes (pour qui, quoi, comment) — viser du texte utile, pas du remplissage
- Garder services / méthode / projets comme socle ; enrichir plutôt que réécrire à zéro
- Une one-page ne remplacera jamais un blog multi-pages : rester focalisé sur l’intention commerciale principale

### 4.9 Validations finales

Après les changements :

1. `npm run build` → inspecter `dist/index.html` et `dist/sitemap.xml` / `dist/robots.txt`
2. [PageSpeed Insights](https://pagespeed.web.dev/)
3. [Rich Results Test](https://search.google.com/test/rich-results)
4. Validateur Open Graph / Twitter Card

---

## 5. Checklist

- [ ] HTML prerendu vérifié (`dist/index.html` / view-source prod)
- [ ] Image OG 1200×630 + URL absolue
- [ ] `twitter:card` = `summary_large_image` (+ `twitter:image`)
- [ ] `link rel="canonical"` → `https://genkumo.fr/`
- [ ] `public/robots.txt` avec `Sitemap: https://genkumo.fr/sitemap.xml`
- [ ] Title keyword-first (&lt; 60 car.)
- [ ] Meta description type SERP (120–155 car.)
- [ ] JSON-LD `ProfessionalService` / `Person` validé
- [ ] Nom réel + portrait dans À propos
- [ ] Liens LinkedIn / GitHub + cohérence des profils
- [ ] Mentions légales réelles
- [ ] Placeholder `[durée]` retiré dans la méthode
- [ ] Contenu hero / about enrichi autour du mot-clé principal
- [ ] Passage PageSpeed + Rich Results + validateur OG

---

## Fichiers clés

| Fichier | Rôle SEO |
|---------|----------|
| `index.html` | title, meta, canonical, JSON-LD, preload fonts |
| `snappy.config.js` | prerender, OG auto, sitemap, `siteUrl` |
| `vite.config.ts` | branchement du plugin snappy |
| `public/` | `robots.txt`, favicon, éventuelle `og-image` |
| `src/data/projects.ts` | preuves d’expertise indexables |
| `src/data/services.ts` | offre / mots-clés naturels |
| `src/data/method.ts` | process + placeholder à finaliser |
| `src/data/links.ts` | contact (+ futurs réseaux) |
| `src/components/organisms/AboutSection.tsx` | E-E-A-T identité |
| `src/components/organisms/HeroSection.tsx` | H1 / promesse |
| `src/components/organisms/Footer.tsx` | mentions légales |

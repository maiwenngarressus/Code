# trois-cent 60

Site de culture design et architecture (homepage + page article).

## Lancer le projet

```
npm install
npm run dev      # serveur de développement (http://localhost:1234)
npm run build    # version de production dans /dist
```

## Structure

- `src/index.html` : homepage
- `src/article.html` : page article
- `src/components/` : composants HTML réutilisables (`<include src="…" locals='{…}'>`)
- `src/scss/` : styles. Les variables (couleurs, polices, espacements) sont dans `_color.scss`, `_font.scss` et `_layout.scss`.

## Changer une image ou un texte

Chaque composant reçoit ses données via l'attribut `locals` :

```html
<include
  src="./components/carte-petite-article.html"
  locals='{"image": "./img/mon-image.jpeg", "alt": "Description", "href": "./article.html", "rubrique": "Architecture", "title": "Mon titre"}'
></include>
```

Utiliser l'apostrophe typographique `’` dans les textes (jamais `'`, qui casse l'attribut).

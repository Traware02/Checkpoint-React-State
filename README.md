# Class Component Checkpoint

## Installation

```bash
npm install
npm start
```

## Ce qui est fait

- `App.js` est un **composant classe** (`extends React.Component`), pas un composant fonction.
- `state` contient un objet `person` (`fullName`, `bio`, `imgSrc`, `profession`) et un booléen `shows`.
- Un bouton appelle `toggleShow()` qui inverse `shows` via `setState`. Le profil ne s'affiche que si `shows === true`.
- `componentDidMount` démarre un `setInterval` qui met à jour `elapsedSeconds` chaque seconde, calculé depuis l'heure de montage du composant (`Date.now()` au montage).
- `componentWillUnmount` nettoie l'intervalle avec `clearInterval`. **Sans ça, tu as une fuite mémoire** si jamais ce composant était démonté (peu probable ici puisque c'est la racine, mais c'est la bonne pratique à retenir).
- Image du profil générée localement dans `public/images/person.png` — pas d'URL externe à risque de lien cassé.

## Point pédagogique

Ce pattern (`componentDidMount` + `setInterval` + `componentWillUnmount`) est l'ancêtre direct de :

```js
useEffect(() => {
  const id = setInterval(...);
  return () => clearInterval(id); // équivalent de componentWillUnmount
}, []);
```

Si cet exercice te demandait de le refaire avec les Hooks, c'est exactement cette structure que tu utiliserais.

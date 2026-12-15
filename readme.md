# Memory

> Examen DCC — janvier 2026

## Préambule

1. Dans le cadre de cet examen de *Développement Côté Client*, vous devez uniquement vous focaliser sur les fichiers
   JavaScript. Mis à part, ajouter ou modifier une balise `script`, on ne vous demande pas de modifier le code HTML ni
   le code CSS qui s'y rapporte.
2. Cet examen dure *maximum 4 heures*.
3. Vous devez respecter [les bonnes pratiques vues en classe](https://github.com/hepl-dcc/dcc-guidelines).
4. Tous les sélecteurs CSS dont vous avez besoin (pour cibler les éléments du DOM) ainsi que les paramètres du jeu sont
   définis dans l'objet `settings` du fichier `src/js/settings.js`.
5. Vous pouvez, si vous le souhaitez, réaliser l'examen en TypeScript.

Voici la version corrigée et simplifiée de votre énoncé :

Voici une version corrigée et améliorée au format Markdown :

## Énoncé 🎯

1. Créez une classe `GameStatus` dans le fichier `src/js/GameStatus.js` qui gère l'état du jeu. Cette classe doit  
   inclure :
    - Un constructeur qui initialise l’état du jeu (`goodCards`, `wrongCards`).
    - Une méthode `reset` qui réinitialise l’état de la classe.

2. Commencez par mélanger le tableau `cards` défini dans `card.js`.

3. À partir du tableau mélangé, générez le code HTML des cartes dans le conteneur défini par  
   `settings.cardContainerSelector`.  
   Attention, il faut remplacer `XXX` par les bonnes valeurs.

```HTML
<div class="card flipped" data-name="XXX">
    <div class="card-inner">
        <div class="card-front">
            <img width="200" height="200" src="./img/XXX" alt="Logo de XXX"/>
        </div>
        <div class="card-back">
            <span>{&nbsp;}</span>
        </div>
    </div>
</div>
```

![](./rendus/generation.jpg "Rendu après la génération des cartes")

4. Maintenant que vous avez généré les cartes, ajoutez l'interactivité suivante :
    - Lorsqu’on clique pour la première fois sur une carte, un **compteur à rebours** de `settings.maxTimeLeft` secondes 
      démarre et s’affiche dans l’élément `settings.timerSelector`.
    - De plus, lorsqu’une carte est cliquée, elle doit se retourner (retirer la classe `flipped`).  
      **Mémorisez** cette carte retournée dans une propriété `previousCard`.
    - Lorsqu’une **deuxième carte** est cliquée (c’est-à-dire que vous avez déjà une valeur pour `previousCard`), il faut :
        - La retourner (retirer la classe `flipped`).
        - Attendre `settings.flipDelay`, puis seulement après cela :
            - **Vérifiez** si les deux cartes sont identiques (même valeur de l’attribut `data-name`).
            - Si elles sont identiques, **mettez à jour** l’état du jeu en conséquence.
            - Si elles ne le sont pas, **retournez-les à nouveau** en leur ajoutant la classe `flipped`.

![](./rendus/play.gif "Jouer 2 bonnes cartes et 2 mauvaises")

5. Vérifiez si le jeu est terminé :
    - Le temps est écoulé (le compteur atteint 0),
    - Ou toutes les paires ont été trouvées.

6. Quand le jeu est terminé :
    - **Arrêtez** le compteur.
    - **Affichez** la boîte de dialogue `settings.dialogSelector` et **utilisez** la fonction `settings.getFeedback()` pour afficher le message approprié.  
      Notez qu’elle prend **3 paramètres**.

![](./rendus/fin.jpg "Boite de dialogue visible à la fin du jeu")

---

**Bonus :**

- Empêchez l’utilisateur de cliquer sur plus de **deux cartes** en même temps.
- Mettez à jour la fonction `settings.getFeedback` de sorte décomposer les minutes et les secondes, seulement si cela est nécessaure. Par exemple pour 30 secondes le message sera : 30 secondes. Tandis que que pour 130 secondes le message sera : 2 minutes et 10 secondes.
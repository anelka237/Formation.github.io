# Leçon : les pilotes (drivers) dans le monde GSM

## 1. C'est quoi un pilote ?

Imagine que tu es en France et que ton ami est au Japon. Il ne parle que japonais, toi que français. Vous ne pouvez pas vous comprendre.

Maintenant, un **interprète** arrive. Il écoute ton français, le dit en japonais, et fait pareil dans l'autre sens. Là, vous pouvez discuter.

**Le pilote, c'est cet interprète.** Le PC parle sa langue, le téléphone parle la sienne. Le pilote les fait se comprendre.

> Sans pilote, le PC voit quelque chose de branché, mais il ne sait pas quoi lui dire.

## 2. Pourquoi c'est important en GSM ?

Un téléphone normal, tu l'allumes et tu touches l'écran. Tout va bien.

Mais un téléphone **bloqué au logo**, ou **verrouillé par un code**, ou avec un **verrouillage réseau**, c'est comme une personne qui ne répond plus à la porte. Il faut lui parler par un petit tunnel : **le câble USB**.

**Pas de pilote, pas de discussion, pas de réparation.**

## 3. Chaque cerveau parle sa propre langue

Chaque téléphone a un processeur, son cerveau : Qualcomm, MediaTek, Unisoc, Samsung et d'autres. Ce sont des langues différentes. **Il faut le bon pilote pour le bon cerveau.**

C'est pour ça qu'on installe un pack avec plusieurs pilotes à la fois.

## 4. Comment savoir si le pilote est là ?

Ouvre le **Gestionnaire de périphériques** de Windows, puis branche le téléphone éteint, avec les boutons de volume selon le modèle.

- Un nom clair apparaît (par exemple *Qualcomm HS-USB QDLoader 9008*) : l'interprète est présent.
- Un **point d'exclamation jaune** ou « Périphérique inconnu » : il faut installer le pilote.

## 5. Le gardien de Windows : la signature obligatoire

Imagine une école avec un **gardien à l'entrée**. Il laisse entrer seulement ceux qui ont une **carte avec un tampon officiel**. C'est la **signature** des pilotes.

Certains pilotes GSM n'ont pas ce tampon, et le gardien les bloque. Attention : le tampon sert aussi à arrêter les pilotes dangereux. Ne fais entrer que ceux dont tu connais la source.

## 6. Les deux outils de cette leçon

### TSM Driver

C'est un pack de près de **11 pilotes** pour différentes marques et plateformes de téléphones. Une grosse boîte à interprètes.

### OpenGSM Break Secure

Le petit utilitaire Windows d'OpenGSM. Son travail : **demander au gardien de fermer les yeux**, pour que TSM Driver puisse s'installer.

## 7. Comment utiliser OpenGSM Break Secure

1. **Double-clique** sur `OpenGSM Break Secure`.
2. Windows demande la permission d'administrateur : clique sur **Oui**.
3. Sur l'écran d'accueil, clique sur **Rejoindre la formation**.
4. Tu arrives sur la fenêtre principale.

### La méthode à préférer : la touche 7 (pilotes sans signature)

Dans l'outil, le bouton « Redémarrer (touche 7) » ne s'active que si la commande automatique échoue. Si elle a réussi, ouvre le menu toi-même : maintiens **Maj** et clique sur **Redémarrer** dans Windows.

1. Choisis **Dépannage**.
2. Puis **Options avancées**.
3. Puis **Paramètres de démarrage**, et **Redémarrer**.
4. Appuie sur **7** (ou F7) : *Désactiver le contrôle obligatoire des signatures de pilotes*.

Cette méthode ne dure qu'**un seul démarrage**. Installe le pilote tout de suite, avant d'éteindre.

### La commande automatique : le mode test

Le bouton **Désactiver la signature** active le « mode test » de Windows.

- **Si ça réussit** : un bouton **Redémarrage nécessaire** s'affiche. Un petit filigrane « Mode test » peut apparaître.
- **Si ça échoue** : souvent à cause de **Secure Boot**. Utilise la touche 7.

**Important :** le mode test accepte les pilotes signés « pour test ». Il **n'accepte pas** les pilotes sans aucune signature. Si l'installation est refusée, utilise la touche 7.

Quand tu as fini, clique sur **Réactiver la protection**, puis redémarre.

## 8. Installer TSM Driver

1. Passe d'abord par la touche 7 (ou le mode test).
2. Lance l'installateur de **TSM Driver** en administrateur et suis les étapes.
3. Si Windows avertit que l'éditeur ne peut pas être vérifié, choisis **Installer quand même**, seulement si le pack vient de la formation.
4. Redémarre si l'installateur le demande.
5. Branche le téléphone et vérifie dans le Gestionnaire de périphériques que le point d'exclamation a disparu.

> Télécharge toujours tes outils depuis la source donnée dans la formation, et passe-les à l'antivirus.

## 9. Si ça ne marche pas

- **Rien n'apparaît** : change de câble et de port USB. Prends un câble de données.
- **Le point d'exclamation reste** : passe par la touche 7, puis réinstalle le pilote.
- **Secure Boot** : avant de le désactiver dans le BIOS, note ta **clé de récupération BitLocker**. Windows peut la demander.
- **Le pilote ne marche plus après un redémarrage** : recommence avec la touche 7.

## 10. À retenir

- Le **pilote** est l'interprète entre le PC et le téléphone.
- **Un cerveau = son pilote.**
- La signature est le **gardien** de Windows.
- Pilote sans signature : **touche 7**.
- Après l'installation, on **vérifie** dans le Gestionnaire de périphériques.

**Fin de la leçon.**

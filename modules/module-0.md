# Module 0 : la récupération des données

Les données d’un client (photos, contacts, messages) sont ce qu’il a de plus précieux. Un écran se remplace, une photo perdue ne se rachète pas.

## 1. Où sont rangées les données ?

:::carte
**La RAM, c’est la table.** On y pose ce qu’on utilise. Quand on éteint, la table est vidée.
:::

:::carte
**La mémoire de stockage, c’est l’armoire.** Les affaires y restent, même quand le téléphone est éteint. C’est elle qui nous intéresse.
:::

Il en existe deux types dans ce cours : **eMMC** et **UFS**. Chacune est une puce qui réunit de la mémoire flash NAND (les tiroirs) et un contrôleur (le rangeur).

## 2. eMMC : une route à une seule voie

<div aria-hidden="true" class="road one"><i></i></div>

Les voitures vont dans un sens, **puis** dans l’autre. On lit **ou** on écrit, pas les deux en même temps.

Technique : interface parallèle sur 8 bits, *half-duplex*, jusqu’à 400 Mo/s en eMMC 5.1. Fréquente sur les téléphones d’entrée de gamme.

## 3. UFS : une autoroute à deux sens

<div aria-hidden="true" class="road two"><i></i><i></i></div>

Les voitures vont et viennent **en même temps**. C’est comme parler au téléphone, alors que l’eMMC ressemble au talkie-walkie.

Technique : liaisons série différentielles, *full-duplex*, file de commandes. Débit théorique d’environ 1,2 Go/s (UFS 2.1), 2,3 Go/s (3.1) et 4,6 Go/s (4.0).

:::carte
⚠ Même si deux puces ont la même forme (BGA153 par exemple), une eMMC et une UFS ne sont pas interchangeables.
:::

## 4. Le coffre et la clé : le chiffrement

Sur les Android récents, l’armoire est un **coffre-fort fermé à clé**. La clé est liée au processeur (zone sécurisée) et au code de l’utilisateur.

:::carte
Dessouder la mémoire pour la lire seule, c’est emporter le coffre sans la clé : on ne voit que du charabia. Il faut garder **le processeur, la mémoire et le code** ensemble.
:::

## 5. Que faire selon la panne ?

:::carte
**Écran cassé**<br>
Remplacer l’écran, même temporairement, déverrouiller avec le client, puis sauvegarder.
:::

:::carte
**Bloqué sur le logo**<br>
Réinstaller le firmware exact du modèle avec une option qui conserve les données. Vérifier avant de lancer : le risque n’est jamais nul.
:::

:::carte
**Téléphone qui ne s’allume plus**<br>
Réparer la carte mère (alimentation, court-circuit) pour le redémarrer une fois et sauvegarder.
:::

:::carte
**Fichiers effacés**<br>
Regarder la corbeille et les sauvegardes (Google Photos, Google Drive). Après une réinitialisation d’usine, la récupération est en général impossible.
:::

## 6. Les 4 règles d’or

1. Pas de réinitialisation d’usine.
2. Jamais de « Format All » ou d’effacement de userdata.
3. Demander l’accord du propriétaire.
4. Sauvegarder avant de réparer le logiciel, dès que c’est possible.

## 7. Supprimé ne veut pas toujours dire détruit

:::carte
**L’analogie du livre.** Supprimer un fichier, c’est souvent rayer son titre dans le sommaire. Les pages restent là jusqu’à ce qu’on écrive par-dessus ou qu’on les arrache.
:::

Des logiciels spécialisés parcourent la mémoire bit par bit, reconnaissent la signature d’un fichier (le début d’une photo JPEG, par exemple) et le reconstituent.

:::carte
<b style="color:#b8ff6a">Bonnes chances</b><br>
Clé USB, carte mémoire, disque dur, tant que l’emplacement n’a pas été réécrit ni effacé.
:::

:::carte
<b style="color:#ff2e88">Très faibles chances</b><br>
Mémoire interne eMMC ou UFS d’un téléphone récent : le chiffrement et la commande TRIM (les pages arrachées) rendent les données illisibles ou les effacent. Cherchez d’abord la corbeille et les sauvegardes.
:::

Dès la perte, n’utilisez plus le support, et enregistrez les fichiers retrouvés **sur un autre disque**.

## 8. Pratique : l’outil de récupération

:::carte
<b id="toolName">Outil de récupération</b><br>
Version pour **Windows uniquement**.

Le fichier RAR (Module_0.rar) contient l’outil et une **vidéo technique** qui montre comment l’installer et l’utiliser.

1. Téléchargez Module_0.rar depuis MediaFire.
2. Installez WinRAR depuis son site officiel (voir « Dépendance » ci-dessous).
3. Faites un clic droit sur le fichier RAR, « Extraire ici », puis saisissez le mot de passe (menu ☰ du module 0).
4. Regardez la vidéo, puis installez l’outil.

<div aria-hidden="true" class="point">👇 Cliquez ici</div>

<a class="dlbig" id="dl" href="https://www.mediafire.com/file/drzravaj20x615a/Module_0.rar/file" target="_blank" rel="noopener">⬇ Télécharger l’outil</a>
:::

## Dépendance : WinRAR

:::carte dep
WinRAR sert à extraire le fichier RAR. **Installez-le uniquement depuis son site officiel.** Choisissez « WinRAR x64 » pour un Windows 64 bits (version d’essai).

<div aria-hidden="true" class="point">👇 Cliquez ici</div>

<a class="dlbig alt" href="https://www.rarlab.com/download.htm" rel="noopener" target="_blank">⬇ Télécharger WinRAR</a>
:::

## Ce qu’il faut retenir

- eMMC et UFS sont les deux mémoires de stockage étudiées.
- Une donnée supprimée n’est pas forcément perdue, sauf si elle a été réécrite, effacée par TRIM ou chiffrée sans clé.
- La récupération est un service que certains clients paient très cher. Annoncez le tarif, obtenez leur accord et ne promettez jamais le résultat.

<h2 style="text-align:center;margin-top:40px">Fin du chapitre 🎉</h2>

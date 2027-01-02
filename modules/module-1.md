# Module 1 : la détection des processeurs

<div aria-hidden="true" class="chip">🧠</div>

## 1. C’est quoi, un processeur ?

:::carte
C’est le **cerveau** du téléphone. Tu touches l’écran, le cerveau réfléchit, le téléphone obéit.
:::

On l’appelle aussi **SoC** : une seule puce qui contient le calcul (CPU), les images (GPU) et souvent le modem (le réseau).

## 2. Pourquoi le reconnaître d’abord ?

:::carte
Chaque cerveau parle **sa langue**. Si tu parles la mauvaise langue, il ne comprend pas. Et avec un mauvais fichier, tu peux bloquer le téléphone.
:::

La règle : **1. Identifier. 2. Choisir l’outil. 3. Sauvegarder. 4. Agir.**

:::carte
**Dans les logiciels spécialisés, il y a des onglets.** Un onglet par cerveau : MediaTek, Qualcomm, Unisoc… Tu dois cliquer sur le bon.
:::

:::carte
📶 **Déblocage réseau** (avec l’accord du propriétaire) : d’abord l’onglet du processeur, puis la fonction réseau.
:::

:::carte
⚡ **Téléphone qui ne démarre plus** : onglet du processeur, puis **Flash** avec le firmware exact du modèle.
:::

:::carte
🧹 **Autre travail** (diagnostic, sauvegarde) : même réflexe, le processeur d’abord.
:::

## 3. Les grandes familles

:::carte
**🔵 MediaTek**<br>
Souvent chez Tecno, Infinix, itel, Xiaomi, Oppo.<br>
Noms : `MT6765, Helio G85, Dimensity`.<br>
Porte secrète : `BootROM (0E8D:0003)` ou `Preloader (0E8D:2000)`.<br>
Outil et fichier : SP Flash Tool, fichier `scatter`.<br>
Protections : Secure Boot, SLA, DAA.<br>

<button class="ui" data-c="0">▶ Voir son démarrage</button>
:::

:::carte
**🟢 Unisoc (ancien Spreadtrum, SPD)**<br>
Souvent les petits prix : itel et certains Tecno.<br>
Noms : `SC7731E, SC9863A, T606, T616`.<br>
Porte secrète : `SPRD U2S Diag (1782:4D00)`.<br>
Outil et fichier : ResearchDownload, fichier `.pac`.<br>
Chargeurs : FDL1 puis FDL2.<br>

<button class="ui" data-c="1">▶ Voir son démarrage</button>
:::

:::carte
**🟣 Qualcomm Snapdragon**<br>
Souvent Samsung, Xiaomi, Oppo, Google Pixel anciens.<br>
Noms : `Snapdragon 680, SM6225, SDM, MSM`.<br>
Porte secrète : `EDL, QDLoader 9008 (05C6:9008)`.<br>
Outil et fichiers : QFIL, chargeur `firehose` et `rawprogram.xml`.<br>

<button class="ui" data-c="2">▶ Voir son démarrage</button>
:::

:::carte
**🟠 Exynos (Samsung)**<br>
Dans beaucoup de Samsung. Noms : `Exynos 850, 1280`.<br>
Mode courant : Download Mode, avec Odin et les fichiers `BL, AP, CP, CSC`.<br>

<button class="ui" data-c="3">▶ Voir son démarrage</button>
:::

:::carte
**🔴 Kirin (Huawei, Honor)**<br>
Noms : `Kirin 710, 980`. Mode de bas niveau : `USB COM 1.0`, souvent par test point.
:::

:::carte
**⚪ Les autres**<br>
Apple puces A (mode DFU), Google Tensor (Pixel 6 et après), Intel Atom (vieilles tablettes).
:::

:::carte
⚠ La marque ne suffit pas ! Deux Samsung peuvent avoir deux cerveaux différents. Vérifie toujours le **modèle exact**.
:::

## 4. Téléphone allumé : on demande

1. Paramètres, puis « À propos du téléphone » : noter le modèle et le processeur.
2. Une application comme CPU-Z, onglet SoC.
3. Avec ADB (débogage USB autorisé) : `adb shell getprop ro.board.platform`

:::carte
`mt…` = MediaTek<br>
`ums…, ud…, sp…` = Unisoc<br>
`msm…, sdm…` ou un surnom comme `bengal` = Qualcomm<br>
`exynos…` = Exynos
:::

Attention : un faux téléphone (contrefaçon) peut mentir sur l’écran.

## 5. Téléphone éteint : on écoute le PC

<div aria-hidden="true" class="road"><i></i></div>

1. Installe les bons pilotes.
2. Ouvre le **Gestionnaire de périphériques** sur Windows.
3. Téléphone éteint, branche le câble. Selon le modèle, maintiens un ou deux boutons de volume.
4. Regarde vite le nom qui apparaît (parfois quelques secondes seulement).
5. Propriétés, Détails, « Numéros d’identification du matériel » : lis `VID` et `PID`.

:::carte
`0E8D` → MediaTek<br>
`1782` → Unisoc<br>
`05C6:9008` → Qualcomm<br>
`04E8` → Samsung (la marque, pas forcément Exynos)<br>
`12D1` → Huawei
:::

## 6. Pratique : Platform Infinity Detector

:::carte
1. Regarde la vidéo.
2. Télécharge et installe l’outil.
3. Branche le téléphone comme montré.
4. Lis la plateforme trouvée.
5. Compare avec le Gestionnaire de périphériques.

<div class="tv"><div><p>▶ OpenGSM · Détecter le processeur</p><iframe allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen="" data-src="https://www.youtube.com/embed/LNyUBP0uXNQ?rel=0&amp;playsinline=1" id="vid" referrerpolicy="strict-origin-when-cross-origin" title="Vidéo du module 1 : détecter le processeur"></iframe><a href="https://youtu.be/LNyUBP0uXNQ" rel="noopener" target="_blank">La vidéo ne démarre pas ? La voir sur YouTube</a></div></div>

<a class="dlbig alt" href="https://www.mediafire.com/file/daaym4399pmskvd/Comment_d%25C3%25A9tecter_les_processeur.mp4/file" rel="noopener" target="_blank">⬇ Télécharger la vidéo</a>

⭐ **Outil Premium.** La vidéo est libre. Le téléchargement de l’outil est réservé aux membres Premium.

<button class="dlbig alt" data-outil style="width:100%;border:0" type="button">⬇ Télécharger l’outil</button>
:::

## 📘 Documentation de l’outil

:::carte
1. **Extraire** le fichier 7z (avec WinRAR ou 7-Zip) (clic droit, « Extraire tout »).
2. **Lancer** l’outil depuis le dossier extrait.
3. **Connecter** le téléphone au PC avec un câble USB.
4. **Lire** la plateforme affichée.
:::

:::carte
🟣 **Qualcomm** → onglet Qualcomm<br>
🟢 **Spreadtrum (Unisoc)** → onglet Unisoc / SPD<br>
🔵 **MediaTek** → onglet MediaTek<br>
🟠 **Exynos** → onglet Samsung / Exynos<br>
🔴 **Kirin (Huawei)** → onglet Huawei / Kirin
:::

:::carte
🤔 **Rien ne s’affiche ?** Change de câble ou de port USB, vérifie les pilotes dans le Gestionnaire de périphériques, puis rebranche (téléphone éteint, avec les boutons de volume selon le modèle).
:::

## 7. Jeu : devine le cerveau !

<div data-jeu></div>

## À retenir

- Le processeur est le cerveau.
- On identifie avant de flasher.
- Le nom USB et le VID/PID sont de bons indices.

<h2 style="text-align:center">Fin du module 1 🎉</h2>

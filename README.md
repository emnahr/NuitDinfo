<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

## Sommaire

- [Lancer et déployer l’application](#run-and-deploy-your-ai-studio-app)
- [Exécuter le projet en local](#run-locally)
- [CESI — Concevoir des incohérences subtiles](#cesi--concevoir-des-incohérences-subtiles)
- [Solutions des énigmes Cyber Escape](#solutions-des-énigmes-cyber-escape)

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/363b9e68-b200-415a-979c-795a4d54b8af

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

# CESI — Concevoir des incohérences subtiles

> **CESI Saint-Nazaire · Nuit de l’Info**

Cette documentation décrit les éléments réellement présents dans le projet. La section « Interprétation finale » est réservée au jury et révèle la lecture narrative possible de l’enquête.

## Sommaire du défi

- [Présentation du projet](#présentation-du-projet)
- [Récit central](#récit-central)
- [Nombre et description des anomalies](#nombre-et-description-des-anomalies)
- [Système d’enquête — CHRONOS ARCHIVE](#système-denquête--chronos-archive)
- [Liens entre les anomalies](#liens-entre-les-anomalies)
- [Interprétation finale — jury](#interprétation-finale--jury)
- [Implémentation technique](#implémentation-technique)
- [Réponse aux critères d’évaluation](#réponse-aux-critères-dévaluation)

## Présentation du projet

Le site est un musée numérique interactif qui parcourt les usages et les objets technologiques de 2006 à 2046. Les premières périodes s’appuient sur des références historiques ; les périodes à partir de 2025 sont présentées comme des futurs spéculatifs.

**THE TIME FRACTURE** ajoute une enquête facultative à cette chronologie. Des visiteurs attentifs peuvent remarquer des écarts entre le calendrier public, des documents d’archive, les entrées d’activité et des textes qui évoluent. L’enquête se déroule dans le musée existant : elle ne remplace pas son parcours et n’est pas requise pour explorer les expositions.

Le bouton **CHRONOS** du navigateur chronologique fixe ouvre le panneau d’enquête. Une autre interaction liée au récit se trouve dans l’accueil de la période 2025–2030 ; un changement conditionnel apparaît dans l’épilogue de 2046 lorsque l’enquête a suffisamment progressé.

## Récit central

L’enquête met en regard trois lectures temporelles, sans les nommer dans l’interface destinée aux visiteurs :

- **La chronologie d’origine** est représentée par la séquence publique et la copie d’événement 17B-1.
- **La chronologie altérée** apparaît dans la copie incompatible 17B-2, dans la date absente et dans la révision de l’épilogue.
- **La chronologie future** laisse des traces dans le journal d’activité qui annonce des actions à 14:32 et 14:36 alors que l’archive affiche 14:29, ainsi que dans l’avis d’itinéraire affiché avant le choix du visiteur.

Les documents et les interactions ne s’accordent donc pas toujours sur l’ordre, le lieu ou l’existence d’un événement. Cette explication constitue la lecture d’ensemble destinée au jury ; le site demande aux visiteurs de comparer les traces plutôt que de leur fournir cette conclusion.

## Nombre et description des anomalies

**Six anomalies** sont configurées et identifiées par des références uniques dans le registre CHRONOS.

### 1. The Premature Record — L’entrée prématurée

1. **Description :** le journal est présenté à l’heure fictive 14:29, mais contient déjà « 14:32 — Archive opened » et « 14:36 — Restricted document accessed ».
2. **Emplacement :** CHRONOS ARCHIVE → onglet **Timeline** → panneau **Access Ledger**.
3. **Découverte :** ouvrir CHRONOS depuis le navigateur chronologique, consulter le journal, puis suivre l’entrée de 14:36. Cette action ouvre la copie restreinte 17B-2 et ajoute l’indice au registre.
4. **Éléments de preuve :** l’heure affichée du journal précède les deux événements annoncés ; après l’accès à la copie, l’entrée est marquée comme confirmée.
5. **Intention narrative :** suggérer que l’archive reçoit une trace d’une action ultérieure.
6. **Lien :** la route annoncée avant le choix (anomalie 4) et la modification horodatée 14:36 (anomalie 6) prolongent cette anticipation.

### 2. The Missing Day — Le jour manquant

1. **Description :** la chronologie publique passe du 17 au 19 mai 2042 sans événement public le 18 mai.
2. **Emplacement :** CHRONOS ARCHIVE → onglet **Timeline** → séquence officielle du district 17 et rapport scellé **FIELD-18**.
3. **Découverte :** cliquer sur **Compare sealed report** à la date sans entrée, ou ajouter le rapport scellé aux notes. Le rapport peut aussi être consulté dans **Evidence** sous la référence FIELD-18.
4. **Éléments de preuve :** le rapport de terrain indique une inspection de fondation le 18 mai à 06:40, alors que le calendrier officiel ne contient aucune entrée ce jour-là.
5. **Intention narrative :** montrer qu’un événement absent des archives publiques a laissé des conséquences et des traces séparées.
6. **Lien :** le rapport de terrain complète la séquence lacunaire (anomalie 2) et aide à comparer les deux copies vérifiées de l’événement 17B (anomalie 3).

### 3. Two Histories, One Event — Deux histoires pour un événement

1. **Description :** deux copies certifiées V-04 décrivent l’événement 17B à des lieux et à des jours différents.
2. **Emplacement :** CHRONOS ARCHIVE → onglet **Evidence** → documents **17B-1** et **17B-2**.
3. **Découverte :** ouvrir les deux copies. L’indice de comparaison est ajouté après inspection des deux documents, quel que soit l’ordre.
4. **Éléments de preuve :** 17B-1 situe l’événement à East Quay le lundi 17 mai ; 17B-2 le situe à West Station le mercredi 19 mai. Les deux portent le sceau V-04 et la mention VERIFIED.
5. **Intention narrative :** faire coexister deux versions crédibles d’un même fait.
6. **Lien :** les dates contradictoires entourent le 18 mai absent du calendrier public (anomalie 2) ; la copie 17B-2 contient également les métadonnées de session de l’anomalie 5.

### 4. The Memory of Tomorrow — La mémoire de demain

1. **Description :** avant tout choix du visiteur, l’accueil de la période annonce qu’une confirmation de route existe déjà pour l’aile est.
2. **Emplacement :** parcours du musée → chapitre **2025–2030** → bloc **Visitor routing / entry desk**. Le reçu est ensuite consultable dans CHRONOS ARCHIVE → **Timeline**.
3. **Découverte :** comparer le message préalable avec les boutons **EAST ARCHIVE** et **WEST ARCHIVE**, puis faire un choix. Le choix est conservé et l’indice est ajouté ; le reçu indique la route annoncée et la route sélectionnée.
4. **Éléments de preuve :** le texte annonce la route est avant le choix. Après sélection, le reçu « Eastern archive entry recorded » affiche aussi l’aile réellement choisie, par exemple West.
5. **Intention narrative :** donner au site l’apparence d’avoir connaissance d’une décision avant qu’elle soit prise.
6. **Lien :** cette anticipation rejoint le journal d’activité futur (anomalie 1) ; la route enregistrée contraste avec la session inconnue de 17B-2 (anomalie 5).

### 5. The Document That Was Already Opened — Le document déjà consulté

1. **Description :** une copie d’archive porte une consultation antérieure attribuée à une session inconnue.
2. **Emplacement :** CHRONOS ARCHIVE → **Evidence** → document **17B-2** et son historique d’accès.
3. **Découverte :** inspecter 17B-2 depuis l’onglet Evidence ou suivre l’entrée 14:36 du journal. La note de session est alors ajoutée au registre.
4. **Éléments de preuve :** le document indique « Last opened 2042-05-17 08:14 by VISITOR-UNKNOWN », tandis que l’enquête courante est datée fictivement de 14:29.
5. **Intention narrative :** évoquer une autre session — possiblement une autre version du visiteur — antérieure à l’enquête présente.
6. **Lien :** l’accès à ce document est aussi prédit par l’entrée de 14:36 (anomalie 1) et fait écho au choix de route anticipé (anomalie 4).

### 6. The Changing Record — Le document qui change

1. **Description :** après la collecte de trois indices distincts, le texte de l’épilogue de 2046 change. La version initiale dit « The incident was successfully prevented » ; la nouvelle dit « The incident was never prevented ».
2. **Emplacement :** parcours du musée → épilogue **Horizon Reached · 2046**. Un contrôle de comparaison apparaît juste avant l’épilogue ; les deux révisions sont également visibles dans CHRONOS ARCHIVE → **Evidence**.
3. **Découverte :** collecter au moins trois indices, puis revenir à la fin de la chronologie. Utiliser **ADD FIELD NOTE** dans le musée ou **COMPARE AND FILE REVISIONS** dans Evidence pour enregistrer cette anomalie.
4. **Éléments de preuve :** les deux formulations sont conservées dans l’historique de révision ; la note de configuration donne l’heure fictive 14:36.
5. **Intention narrative :** montrer que l’information historique se modifie au cours de l’enquête, de manière liée à sa progression.
6. **Lien :** l’heure de révision relie le changement au journal d’activité de 14:36 (anomalie 1) ; la contradiction s’ajoute aux versions incompatibles des documents 17B (anomalie 3).

## Système d’enquête — CHRONOS ARCHIVE

Le panneau CHRONOS est une interface de consultation facultative, ouverte depuis le bouton portant ce nom dans le navigateur chronologique fixe. Il est composé de quatre onglets :

- **Timeline :** présente la séquence officielle de mai 2042, le jour sans entrée, le rapport FIELD-18, le journal d’activité fictif et, après un choix d’entrée, son reçu de route.
- **Evidence :** donne accès aux copies 17B-1 et 17B-2, au rapport FIELD-18, aux notes recueillies et, après trois indices, à l’historique de révision de l’épilogue.
- **Connections :** permet de sélectionner au moins deux indices recueillis et de rédiger une interprétation personnelle. Le système ne révèle ni ne note une réponse attendue.
- **Conclusion :** permet d’écrire puis de déposer une théorie libre. Il n’y a pas de correction automatique.

Les indices apparaissent dans le registre avec une référence CHR-014, CHR-022, CHR-031, CHR-044, CHR-051 ou CHR-063, un titre et une source. Les indices peuvent être recueillis dans des ordres différents ; ils ne sont pas dupliqués. L’anomalie 6 dépend toutefois d’un seuil de progression : trois identifiants d’indice distincts doivent déjà avoir été collectés.

L’état de l’enquête — indices, choix de route, sélections et note de connexion, théorie et état de dépôt — est sauvegardé dans le `localStorage` du navigateur sous la clé `chronos-investigation-v1`. Les heures affichées sont fixes et fictives ; l’horloge de l’appareil n’est pas utilisée. La progression est restaurée après navigation et rafraîchissement si le stockage local du navigateur est disponible.

## Liens entre les anomalies

- **1 ↔ 4 :** le journal et l’avis de route présentent tous deux des actions annoncées avant leur réalisation.
- **2 ↔ 3 :** le rapport du 18 mai et les deux copies de 17B montrent une histoire publique incomplète et des récits incompatibles.
- **4 ↔ 5 :** la route qui semble connue d’avance fait écho à la session inconnue déjà enregistrée sur 17B-2.
- **1 ↔ 6 :** la révision de l’épilogue porte la même heure fictive, 14:36, que l’accès futur annoncé dans le journal.

Les visiteurs peuvent mettre ces éléments en relation sur le tableau **Connections** en sélectionnant plusieurs notes et en enregistrant leur propre commentaire. L’interface conserve leur hypothèse sans la corriger, afin que la conclusion découle de la comparaison des dates, des documents et des interactions.

## Interprétation finale — jury

Cette explication est destinée au jury et ne doit pas être copiée dans l’interface visiteur.

La lecture proposée est que le musée conserve simultanément des traces d’une chronologie d’origine, d’une chronologie altérée et d’informations venues d’un futur possible. La copie 17B-1 soutient le récit d’origine ; 17B-2 et l’absence du 18 mai rendent visible une version modifiée ; les heures futures du journal, la route anticipée et la révision de 14:36 laissent apparaître des informations qui semblent provenir d’un autre moment. Le site paraît donc contenir plusieurs versions du temps qui se chevauchent.

## Implémentation technique

| Fichier | Rôle |
|---|---|
| `src/chronos/chronosData.ts` | Définit les six références d’indices, les entrées officielles et les documents d’archive. |
| `src/chronos/useChronosInvestigation.ts` | Centralise la collecte sans doublon, les sélections, les notes, la théorie et la persistance locale. |
| `src/chronos/ChronosClue.tsx` | Fournit le contrôle réutilisable de collecte d’un indice dans le musée. |
| `src/chronos/ChronosArchive.tsx` | Affiche les quatre onglets d’enquête et les contrôles de consultation et de dépôt. |
| `src/App.tsx` | Monte l’état partagé et le panneau CHRONOS dans l’application existante. |
| `src/components/TimelineNavigator.tsx` | Ajoute le point d’accès à CHRONOS dans le navigateur chronologique existant. |
| `src/components/EraSection.tsx` | Intègre le choix de route de 2025–2030 et le texte révisé de l’épilogue 2046. |

La découverte repose sur les interactions avec les documents et les contrôles du parcours, et non sur la recherche de pixels cachés. Le seuil du changement de texte est dérivé du nombre d’identifiants d’indices distincts. La sauvegarde est effectuée avec l’API Web `localStorage`, dans le hook React. L’interface utilise React et TypeScript, les classes Tailwind déjà présentes dans le projet, et l’icône `Archive` de `lucide-react`. Aucune nouvelle dépendance n’a été ajoutée pour l’enquête.

## Réponse aux critères d’évaluation

### Pertinence des incohérences — 30 %

Les anomalies utilisent le cadre déjà établi par le musée : une chronologie d’objets historiques et des ères futures spéculatives. Les contradictions portent sur des archives, des dates, des copies certifiées, un parcours visiteur et la mémoire de l’épilogue ; elles enrichissent donc le thème « chaque moment laisse une trace ».

### Qualité d’intégration — 30 %

Le point d’entrée CHRONOS est ajouté au navigateur chronologique existant. Le choix de route apparaît dans le chapitre 2025–2030, tandis que la modification de texte est placée dans l’épilogue de 2046 et ne survient qu’après trois indices. L’enquête reste facultative et ne remplace pas le parcours principal.

### Originalité — 20 %

La combinaison de journal d’activité à heure future, date manquante, copies vérifiées incompatibles, choix annoncé avant d’être fait, consultation par une session inconnue et description révisée compose une enquête temporelle plutôt qu’une série de questions autonomes.

### Jouabilité de l’enquête — 20 %

Les visiteurs peuvent consulter les documents dans plusieurs ordres, recueillir six indices référencés, les sélectionner sur un tableau de relations et déposer une théorie libre. Les indices sont conservés localement entre les visites et les réponses ne sont ni notées ni révélées automatiquement.

# Solutions des énigmes Cyber Escape

> **Réservé à la documentation / contient les solutions.** Cette section documente le mini-jeu **THE TIMELINE PARADOX**, accessible depuis le lien Cyber Escape du site. Les quatre étapes restent dans la même page.

## 1. Ghost in the Network

- **Solution :** isoler **NODE-03 — OPS WORKSTATION** (`10.0.0.24`). Ne pas isoler CHRONOS CORE (`NODE-02`).
- **Démarche :** sélectionner les nœuds pour inspecter leurs détails, puis utiliser **TRACE CONNECTION**. Le jeton suspect part du poste NODE-03, transite par le relais NODE-01 et sort vers NODE-04 (`203.0.113.77`). Le relais n’est donc pas la machine d’origine.
- **Validation :** sélectionner NODE-03 et cliquer **ISOLATE SELECTED NODE**. L’isolation du cœur est refusée ; l’isolation d’un autre nœud est considérée incorrecte.

## 2. The Impossible Memory

- **Solution :** ordre des captures **P01 → P02 → P03**. La copie manipulée est **P02 / FRAME — BUILD**.
- **Démarche :** ouvrir les trois photographies pour comparer leurs dates de capture, modification et archivage. Pour P02, la capture date du 17 mai 2042 à 08:42, la modification du 20 mai à 21:14 et l’archivage du 21 mai à 09:02. Les dates de capture des trois images donnent P01 (16 mai), P02 (17 mai), P03 (19 mai).
- **Indices à inspecter :** récupérer **DELETED / NOTE** et **VIDEO / 08:42**, puis placer les trois images dans l’ordre de capture et verrouiller la reconstruction. L’implémentation exige les cinq éléments inspectés (trois images, note et vidéo) ainsi que l’ordre exact.

## 3. The Language of Machines

- **Solution :** la roue doit être réglée sur un décalage César de **3**, en déchiffrant vers l’arrière. Le système permet de récupérer le décalage en inspectant le message système Legacy Incident, qui indique `03`.
- **Fragments déchiffrés :**
  1. `THE TOWER WAS NOT IN THE ORIGINAL RECORD`
  2. `LOOKING BACKWARD REVEALS THE TRUTH`
  3. `ECHO-7 HAS THE KEY`
- **Validation :** décoder les trois fragments avec le décalage 3, puis cliquer **ASSEMBLE KEY**. Le programme identifié est **ECHO-7**.

## 4. Break the Loop

- **Condition fautive :** `if (state.year === 2040 && state.loop < 3)`. Lorsque l’année vaut 2040 et que le compteur est inférieur à 3, le programme remet l’année à 2040, incrémente le compteur et redémarre.
- **Démarche :** exécuter la simulation avec les valeurs initiales pour observer les redémarrages, puis sélectionner la ligne de condition fautive. Cliquer **PATCH SELECTED CONDITION** neutralise la garde et rend visible la commande de maintenance.
- **Commande :** `PRESERVE_HISTORY`.
- **Validation :** exécuter **EXECUTE SAFE RESTORE** après le correctif. La simulation est entièrement locale ; aucun code du pseudoprogramme n’est exécuté par le navigateur.

## Mission finale

Après les quatre étapes, deux conclusions narratives sont proposées :

- **RESTORE** — contient ECHO-7 et rétablit la chronologie officielle ; le rapport final indique que les archives des témoins sont sécurisées.
- **PRESERVE** — maintient la chronologie altérée et préserve ECHO-7 ; le rapport final indique également que les archives des témoins sont sécurisées.

Ces deux options terminent la mission. Le jeu n’impose pas une réponse unique à ce choix : elles produisent des transmissions et des messages de fin différents.

# Journal des versions · Changelog

Ce fichier suit le principe de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et la numérotation [SemVer](https://semver.org/lang/fr/).
La section de la version taguée sert de texte à la release GitHub.

<!-- release:1.0.4 -->
## [1.0.4] — textes européens, mises à jour · European texts, updates

### Français

**Les contrôles, les sévérités et les scores ne changent pas** : un même registre donne les mêmes constats qu'en 1.0.3.

- Textes des constats : ils décrivent le format (xBRL-CSV de l'EBA, enveloppe OneGate) au lieu de parler du « format ACPR ». Le format xBRL-CSV est celui de toutes les autorités européennes ; l'ACPR reste citée quand elle est plus stricte que l'EBA.
- Correction d'un texte : le destinataire de l'enveloppe OneGate n'est BDF que pour une remise à l'ACPR (ENV-005).
- `python-multipart` 0.0.37 : lecture des fichiers déposés plus conforme à la norme (RFC 2046).
- `fastapi` 0.168.4, `vite` 8.4.6 et autres mises à jour mineures ; images Docker de base reconstruites.

### English

**The checks, severities and scores do not change**: the same register gives the same findings as in 1.0.3.

- Finding texts: they describe the format (EBA xBRL-CSV, OneGate envelope) instead of speaking of an "ACPR format". The xBRL-CSV format is the one of every European authority; the ACPR remains cited when it is stricter than the EBA.
- Text fix: the recipient of the OneGate envelope is BDF only for a filing to the ACPR (ENV-005).
- `python-multipart` 0.0.37: reading of uploaded files closer to the standard (RFC 2046).
- `fastapi` 0.168.4, `vite` 8.4.6 and other minor updates; rebuilt Docker base images.
<!-- /release:1.0.4 -->

<!-- release:1.0.3 -->
## [1.0.3] — mises à jour de sécurité · security updates

### Français

Les dépendances livrées dans les ZIP sont mises à jour. **Les contrôles, les sévérités et les scores ne changent pas** : un même registre donne les mêmes constats qu'en 1.0.2.

- `lxml` 6.2.1 : correctifs de sécurité (GHSA-59qx-3jjv-x996, GHSA-23p9-v872-36p9). Un fichier XML piégé pouvait faire planter la lecture d'un registre.
- `python-multipart` 0.0.36 : lecture des fichiers déposés plus stricte.
- `fastapi` 0.168.3, `polars` 2.2.0, `vite` 8.4.4 et autres mises à jour mineures.

### English

The dependencies shipped in the ZIPs are updated. **The checks, severities and scores do not change**: the same register gives the same findings as in 1.0.2.

- `lxml` 6.2.1: security fixes (GHSA-59qx-3jjv-x996, GHSA-23p9-v872-36p9). A crafted XML file could crash the reading of a register.
- `python-multipart` 0.0.36: stricter reading of uploaded files.
- `fastapi` 0.168.3, `polars` 2.2.0, `vite` 8.4.4 and other minor updates.
<!-- /release:1.0.3 -->

<!-- release:1.0.2 -->
## [1.0.2] — textes plus clairs · clearer texts

### Français

Les constats et la synthèse « En résumé » ont été réécrits pour se lire plus facilement, en français comme en anglais. **Les contrôles, les sévérités et les scores ne changent pas** : un même registre donne les mêmes constats qu'en 1.0.1.

- Des phrases complètes, le sens d'abord, puis le code : « Dans B_05.01, la colonne B_05.01.0010 contient 1 LEI dont la clé de contrôle n'est pas valide. »
- Les mots s'accordent avec les nombres : « 1 constat est bloquant », « 3 constats sont bloquants ». Fini les « constat(s) ».
- Explications, recommandations et conseils d'expert plus directs et plus concrets.
- Typographie française soignée (espaces insécables avant les deux-points et dans les guillemets).
- Anglais : plus de guillemets français (par exemple dans PKG-013) ; les décisions propres au projet sont présentées comme « choix des experts du projet » dans les deux langues.

### English

The findings and the "In short" overview have been rewritten to read more easily, in English as in French. **The checks, severities and scores do not change**: the same register gives the same findings as in 1.0.1.

- Complete sentences, meaning first, then the code: "In B_05.01, column B_05.01.0010 contains 1 LEI whose check digits are not valid."
- Words agree with numbers: "1 finding is blocking", "3 findings are blocking". No more "finding(s)".
- More direct and concrete explanations, recommendations and expert advice.
- Careful French typography (non-breaking spaces before colons and inside quotation marks).
- English: no more French quotation marks (for example in PKG-013); decisions specific to the project are presented as "choice of the project's experts" in both languages.
<!-- /release:1.0.2 -->

<!-- release:1.0.1 -->
## [1.0.1] — correctifs de sécurité · security fixes

### Français

Correctifs issus de l'analyse automatique du code (CodeQL). Aucune des deux failles n'était exploitable dans DORA QA, mais la mise à jour est recommandée.

- Le fichier de traduction est choisi parmi les fichiers livrés, jamais construit à partir du code de langue reçu : un code inattendu ne peut plus désigner un autre fichier.
- Le lien d'export des constats n'est suivi que s'il s'agit d'une adresse http(s) de l'application.

Aucun changement dans les contrôles ni dans les résultats d'analyse.

### English

Fixes from the automatic code analysis (CodeQL). Neither weakness was exploitable in DORA QA, but updating is recommended.

- The translation file is picked among the shipped files, never built from the language code received: an unexpected code can no longer point to another file.
- The export link of the findings is only followed if it is an http(s) address of the application.

No change in the checks or in the analysis results.
<!-- /release:1.0.1 -->

<!-- release:1.0.0 -->
## [1.0.0] — première version publique · first public release

### Français

Première version publique de **DORA Register Quality Analyst (DORA QA)**, gratuite et open source sous licence **EUPL 1.2**.

**Ce que fait DORA QA**
- Analyse, **sur votre poste**, un registre d'information DORA (règlement d'exécution (UE) 2024/2956, taxonomie EBA 4.0), au format ZIP xBRL-CSV ou dans son enveloppe XML OneGate (ACPR).
- Classe les constats par gravité, avec pour chacun une explication en clair, sa référence (règle EBA, article de l'ITS, note de l'ACPR) et un conseil pour le corriger.
- Calcule les scores de conformité réglementaire, de qualité et de confiance ; exporte les constats en CSV et JSON Lines.
- Interface en français et en anglais.

**Deux versions, pour Windows, macOS (puce Apple et Intel) et Linux (x86_64)**
- **Hors ligne** : aucune connexion, jamais. Les contrôles qui interrogent le GLEIF sont absents, et l'écran comme les exports l'indiquent.
- **En ligne** : au démarrage seulement, téléchargement de la copie publique du GLEIF pour vérifier les LEI et les mères ultimes ; aucun registre n'est accepté pendant ce téléchargement.

**Confidentialité**
- Le registre n'est jamais envoyé sur Internet ; l'application ne répond que sur `127.0.0.1`.
- Rien n'est conservé : le fichier est purgé à la fin de l'analyse et à l'arrêt.

**Avertissement**
- Une fenêtre de non-responsabilité s'affiche à chaque lancement : les résultats sont indicatifs et ne constituent pas une attestation de conformité.

**À savoir**
- Les exécutables ne sont pas signés : voir le README pour passer SmartScreen (Windows) et Gatekeeper (macOS). Une entreprise peut demander une version signée à son nom (modèle d'issue « Demande de signature entreprise » ou dora-qa@proton.me).
- Vérifiez l'empreinte de votre ZIP avec `SHA256SUMS.txt`. La nomenclature logicielle (SBOM, SPDX) est jointe.

### English

First public release of **DORA Register Quality Analyst (DORA QA)**, free and open source under the **EUPL 1.2**.

**What DORA QA does**
- Analyses a DORA register of information (Implementing Regulation (EU) 2024/2956, EBA taxonomy 4.0) **on your own computer**, as an xBRL-CSV ZIP or inside its OneGate XML envelope (ACPR).
- Ranks findings by severity, each with a plain-language explanation, its reference (EBA rule, ITS article, ACPR note) and advice on how to fix it.
- Computes regulatory, quality and confidence scores; exports findings as CSV and JSON Lines.
- User interface in French and English.

**Two editions, for Windows, macOS (Apple chip and Intel) and Linux (x86_64)**
- **Offline**: no connection, ever. Checks that query the GLEIF are left out, as the screen and exports state.
- **Online**: at start-up only, downloads the public GLEIF copy to check LEIs and ultimate parents; no register is accepted during the download.

**Privacy**
- The register is never sent over the Internet; the application only listens on `127.0.0.1`.
- Nothing is kept: the file is purged at the end of the analysis and on shutdown.

**Disclaimer**
- A disclaimer is shown at every launch: results are indicative and are not a certificate of compliance.

**Good to know**
- The executables are not signed: see the README to get past SmartScreen (Windows) and Gatekeeper (macOS). A company can request a build signed in its own name (issue template "Enterprise signing request" or dora-qa@proton.me).
- Check your ZIP against `SHA256SUMS.txt`. A software bill of materials (SBOM, SPDX) is attached.
<!-- /release:1.0.0 -->

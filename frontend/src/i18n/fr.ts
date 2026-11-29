// SPDX-License-Identifier: EUPL-1.2
import type { Dictionary } from './en';

/** Textes français de l'interface. */
export const fr: Dictionary = {
  app: {
    version: 'Version {version}',
    colon: '\u00a0: ',
    local: 'Analyse locale · aucune donnée transmise',
  },
  about: {
    button: 'À propos du moteur',
    title: 'À propos du moteur',
    loading: 'Chargement…',
    error:
      "Les informations du moteur n'ont pas pu être lues. Vérifiez que le backend est démarré.",
    engine: 'Moteur',
    version: 'Version {version}',
    taxonomy: 'Taxonomie DORA de l’EBA {version}',
    catalog: 'Catalogue de {count} constats · empreinte {fingerprint}',
    sourcesTitle: 'Sources des contrôles',
    sources: {
      dora: 'Règlement (UE) 2022/2554 (DORA)',
      its: "Règlement d'exécution (UE) 2024/2956 (registre d'information)",
      eba_codes: 'EBA, taxonomie XBRL 4.0 et documentation technique',
      eba_labels: 'EBA, liste des valeurs possibles des champs',
      eba_rules: 'EBA, règles de validation (version 4.4, phase 1)',
      eba_deactivations: 'EBA, règles de validation désactivées',
    },
    scoresTitle: 'Scores',
    legalTitle: 'Mentions légales',
    licenceTitle: 'Licence',
    notYet: 'À venir.',
    close: 'Fermer',
  },
  language: { label: 'Langue' },
  disclaimer: {
    title: 'Avertissement',
    body: "DORA QA est un outil gratuit fourni « en l'état », sans garantie. Ses constats et conseils sont indicatifs : ils reposent sur la lecture des textes réglementaires et sur l'expérience des experts du projet, mais ne remplacent pas un avis juridique ou réglementaire et ne constituent pas une attestation de conformité opposable. Un registre sans constat peut encore être rejeté par l'autorité compétente. L'entité déclarante reste seule responsable du contenu et de la remise de son registre d'information. Le développeur décline toute responsabilité quant à l'usage des résultats.",
    accept: "J'ai lu et j'accepte cet avertissement",
    continue: 'Continuer',
  },
  backend: {
    status: 'État du backend\u00a0:',
    checking: 'Vérification',
    ok: 'OK',
    unreachable: 'Injoignable',
    apiVersion: 'API version {version}',
    taxonomy: 'taxonomie EBA {version}',
    calling: 'Appel de {url}',
    helpBefore:
      'Aucune réponse valide de {url}. Vérifiez que le conteneur du backend est démarré avec',
    helpAfter: ', puis vérifiez de nouveau.',
    checkAgain: 'Vérifier de nouveau',
  },
  gleif: {
    status: 'GLEIF :',
    copy: 'copie du {date}',
    unavailable: 'aucune copie installée, les contrôles GLEIF ne seront pas réalisés',
    offline:
      'contrôles non disponibles dans cette version hors ligne (existence, statut, pays et mère ultime des LEI non vérifiés auprès du GLEIF)',
    splashTitle: 'Mise à jour en ligne en cours',
    splashBody: "L'outil met à jour en ligne sa copie de la base GLEIF.",
    splashNoImport: "Il ne peut pas accepter de registre pour l'instant.",
    splashConnecting: 'Connexion…',
    progress: '{received} Mo sur {total} Mo ({percent} %)',
    splashCloses: 'Cet écran se fermera tout seul à la fin de la mise à jour.',
    failed: {
      title: 'La mise à jour en ligne de la copie GLEIF a échoué',
      reasons: {
        network:
          "L'outil n'a pas pu joindre GitHub, où est publiée la copie du GLEIF : pas de connexion Internet, ou un pare-feu ou un proxy d'entreprise bloque la connexion.",
        no_access:
          "La copie publiée du GLEIF n'est pas accessible (dépôt introuvable ou accès refusé).",
        no_release: "Aucune copie du GLEIF n'est publiée pour le moment.",
        github_error:
          'GitHub a répondu par une erreur ou est momentanément indisponible (il limite peut-être aussi le nombre de requêtes).',
        download_error: 'Le téléchargement de la copie a été refusé ou interrompu.',
        checksum:
          "La copie téléchargée est incomplète ou altérée (empreinte incorrecte) : elle n'a pas été installée.",
        bad_release:
          "La copie publiée est incomplète ou dans un format inattendu : elle n'a pas été installée.",
        too_long:
          'La mise à jour a duré plus de 15 minutes et a été arrêtée (connexion trop lente).',
        interrupted: "La mise à jour s'est arrêtée avant la fin, sans donner de raison.",
        internal: 'Une erreur inattendue est survenue pendant la mise à jour.',
      },
      kept: "L'analyse utilise la copie déjà installée, du {date}.",
      none: "Aucune copie n'est installée : les contrôles GLEIF ne seront pas réalisés. Le reste de l'analyse fonctionne normalement.",
      network:
        "Sur un réseau d'entreprise, demandez à votre service informatique d'autoriser api.github.com et les adresses de téléchargement de GitHub, ou utilisez la version hors ligne.",
      retry:
        'Relancez DORA QA pour réessayer. Si le problème persiste, signalez-le sur GitHub ou à dora-qa@proton.me en indiquant le code ci-dessous.',
      code: 'Code : {code}',
    },
  },
  upload: {
    section: 'Import du registre',
    title: "Déposer un registre d'information",
    help: "Déposez le package ZIP, ou l'enveloppe XML qui le contient. Le fichier est analysé sur cette machine et supprimé dès la fin de l'import.",
    fileLabel: 'Fichier du registre',
    choose: 'Choisir un fichier',
    analysing: 'Analyse de {name}',
  },
  errors: {
    importFailed: "{name} n'a pas pu être importé.",
    network:
      "L'API à l'adresse {url} n'a pas répondu. Vérifiez que le backend est démarré, puis réessayez.",
    http: "L'import a échoué (HTTP {status}).",
  },
  result: {
    reassure: {
      title: 'Votre registre reste chez vous',
      points: [
        'Analyse locale : le fichier est traité sur cette machine.',
        "Aucun stockage : il est supprimé dès la fin de l'analyse.",
        "Aucun appel externe : rien n'est envoyé vers un service tiers.",
        'Chaque anomalie est expliquée, sourcée, avec la marche à suivre.',
      ],
    },
    loading: {
      title: 'Votre fichier est en cours de validation…',
      help: "Les contrôles s'exécutent localement, cela ne prend que quelques instants.",
    },
    restart: 'Redémarrer le validateur',
    checks: 'Contrôles',
    onlyFailed: 'Voir uniquement les contrôles en échec ou en alerte',
    allPassed: 'Tous les contrôles sont réussis.',
    otherFindings: 'Autres constats',
    tiles: {
      performed: 'Contrôles réalisés',
      rows: 'Lignes analysées',
      failed: 'En échec',
      warnings: 'Alertes',
      passed: 'Réussis',
    },
    score: {
      title: 'Score provisoire',
      formula:
        "Poids obtenu {earned} / poids total {total}. Un contrôle bloquant pèse plus qu'une alerte ; une alerte vaut la moitié de son poids ; un contrôle qui n'a pu être réalisé à cause d'un échec antérieur ne rapporte rien.",
      note: "Indicateur interne de qualité, sans valeur réglementaire. Il ne préjuge pas de l'acceptation du registre par une autorité compétente.",
      none: 'Non calculé',
    },
    checkStatus: {
      PASSED: 'Réussi',
      WARNING: 'Alerte',
      FAILED: 'Échec',
      SKIPPED: 'Non réalisé',
      NOT_EVALUATED: 'Non évalué (colonne absente)',
    },
    section: "Résultat de l'import",
    heading: 'Import\u00a0:',
    status: {
      SUCCESS: 'Réussi',
      SUCCESS_WITH_WARNINGS: 'Réussi avec avertissements',
      FAILED: 'Échec',
    },
    summary: {
      SUCCESS: 'Le fichier est valide et ses tables sont chargées.',
      SUCCESS_WITH_WARNINGS:
        'Les tables sont chargées. Certains constats sont à corriger avant la remise.',
      FAILED: "Le fichier comporte des constats bloquants\u00a0: il serait rejeté en l'état.",
    },
    counts: {
      tables: { one: '{count} table', other: '{count} tables' },
      rows: { one: '{count} ligne', other: '{count} lignes' },
      blockers: { one: '{count} bloquant', other: '{count} bloquants' },
      majors: { one: '{count} majeur', other: '{count} majeurs' },
      minors: { one: '{count} mineur', other: '{count} mineurs' },
    },
    package: 'Package',
    findings: 'Constats ({count})',
    noFinding: 'Aucun constat.',
    tables: 'Tables ({count})',
    missingTemplates: 'Modèles manquants\u00a0: {list}',
    identity: {
      file: 'Fichier',
      source: 'Source',
      entity: 'Entité (LEI)',
      scope: 'Périmètre',
      referenceDate: 'Date de référence',
      taxonomyVersion: 'Version de taxonomie',
      currency: 'Devise',
      envelopeDomain: 'Domaine de remise',
    },
    columns: {
      table: 'Table',
      file: 'Fichier',
      rows: 'Lignes',
      columns: 'Colonnes',
    },
  },
  overview: {
    title: 'En résumé',
    priorities: 'En priorité',
  },
  scores: {
    regulatory: 'Score réglementaire',
    quality: 'Score qualité',
    confidence: 'Confiance',
    regulatoryScope: 'Règles officielles et contrôles techniques seulement.',
    qualityScope: "Tous les contrôles, conseils de l'expert compris.",
    notEvaluated: 'non évalué',
    weights: 'Poids obtenu {earned} / {total}, sur {checks} contrôles.',
    notRun: "Contrôles qui n'ont pas pu être réalisés : {list}.",
    provisional: {
      one: "Dont {count} constat issu d'une règle provisoire.",
      other: 'Dont {count} constats issus de règles provisoires.',
    },
    confidenceFull: 'Tous les contrôles concernant le fichier ont tourné, sans constat bloquant.',
    confidenceBlocked: "Au moins un constat bloquant : le registre serait rejeté en l'état.",
    confidenceNotRun: "Non évaluée : certains contrôles n'ont pas pu être réalisés ({list}).",
    warning:
      "Indicateurs internes de qualité, sans valeur réglementaire. Ils ne préjugent pas de l'acceptation du registre par une autorité compétente.",
    how: 'Comment sont calculés ces scores ?',
    formula: {
      weight:
        'Chaque contrôle pèse le poids de son constat le plus grave : bloquant 5, majeur 3, mineur 1, information 1.',
      earned:
        'Un contrôle réussi rapporte tout son poids, un contrôle en alerte la moitié, un contrôle en échec (au moins un constat bloquant) rien.',
      notRun:
        "Un contrôle qui concerne le fichier mais n'a pas tourné, ou n'a pas pu lire une colonne, ne rapporte rien et reste compté : un fichier qui s'arrête tôt ne peut pas paraître bon.",
      outOfScope:
        "Un contrôle qui ne concerne pas le fichier (contrôle d'enveloppe sur un ZIP) sort du total.",
      result:
        "Score = poids obtenu / poids total, de 0 à 100. Le score réglementaire ne garde que les règles officielles et les contrôles techniques ; le score qualité garde tous les contrôles. La confiance vaut 0 dès qu'un contrôle échoue sur un constat bloquant.",
    },
  },
  exportDialog: {
    open: 'Exporter les constats',
    title: 'Exporter les constats affichés',
    scope: {
      one: "{count} constat, avec toutes ses occurrences, filtres de l'écran appliqués.",
      other: "{count} constats, avec toutes leurs occurrences, filtres de l'écran appliqués.",
    },
    warning:
      "Cet export contient des valeurs issues de votre registre. Il est créé sur ce poste et n'est conservé nulle part par l'application.",
    format: 'Format',
    csv: 'CSV (Excel)',
    jsonl: 'JSON Lines',
    withoutValues: 'Exclure les valeurs du registre',
    cancel: 'Annuler',
    download: 'Télécharger',
  },
  concentration: {
    title: 'Indicateurs de concentration',
    subtitle:
      'Repères sur la dépendance aux prestataires : ils ne produisent aucun constat et ne changent aucun score.',
    notApplicable: "Sans objet : le registre n'a aucune ligne dans B_02.02.",
    insufficient: 'Calcul impossible : les données de B_02.02 ne suffisent pas.',
    summary: {
      one: '{count} prestataire direct sur {rows} lignes de B_02.02. Indice de Herfindahl-Hirschman : {hhi}.',
      other:
        '{count} prestataires directs sur {rows} lignes de B_02.02. Indice de Herfindahl-Hirschman : {hhi}.',
    },
    hhiHelp:
      'De 0 à 10 000 ; 10 000 signifie un seul prestataire. Repères usuels : moins de 1 500, peu concentré ; plus de 2 500, très concentré.',
    mainProviders: 'Principaux prestataires (part des lignes)',
    criticalFunctions: {
      one: '{count} fonction critique ou importante',
      other: '{count} fonctions critiques ou importantes',
    },
    noSingleProvider:
      'Aucune fonction critique ou importante ne repose sur un seul prestataire direct.',
    singleProvider: {
      one: '{count} fonction critique ou importante repose sur un seul prestataire direct : {list}.',
      other:
        '{count} fonctions critiques ou importantes reposent sur un seul prestataire direct : {list}.',
    },
    byServiceType: 'Par type de service TIC',
    byHeadquarters: 'Par pays du siège du prestataire',
    byProvision: 'Par pays de fourniture du service',
    unknown: 'non renseigné',
  },
  explorer: {
    origin: 'Origine',
    status: 'Statut',
    statuses: {
      CONFIRMED: 'sévérité confirmée',
      PROVISIONAL: 'sévérité provisoire',
      PO_VALIDATED: 'sévérité fixée par les experts du projet',
    },
    view: 'Vue',
    viewAll: 'Tous les constats',
    viewRegulatory: 'Vue réglementaire',
    viewExpert: 'Vue experte',
    moreExpert: {
      one: "{count} conseil de l'expert de plus dans la vue experte.",
      other: "{count} conseils de l'expert de plus dans la vue experte.",
    },
    expertBanner:
      "Les conseils de l'expert sont plus exigeants que les règles officielles : un conseil n'est jamais une non-conformité réglementaire.",
    all: 'Tous',
    severity: 'Sévérité',
    category: 'Catégorie',
    check: 'Contrôle',
    table: 'Tableau',
    row: 'Ligne',
    column: 'Colonne',
    reset: 'Effacer les filtres',
    count: {
      one: '{count} constat affiché sur {total}',
      other: '{count} constats affichés sur {total}',
    },
    none: 'Aucun constat ne correspond à ces filtres.',
  },
  finding: {
    showAll: 'Voir les {total}',
    exportCsv: 'Exporter en CSV',
    loadFailed:
      "Impossible de lire toutes les occurrences : l'analyse n'est plus en mémoire (30 minutes, deux analyses au plus). Relancez l'analyse.",
    csv: {
      code: 'Code',
      table: 'Tableau',
      row: 'Ligne',
      column: 'Colonne',
      value: 'Valeur',
      targetTable: 'Tableau attendu',
      targetColumn: 'Colonne attendue',
      side: 'Côté',
    },
    technicalDetails: 'Détails techniques',
    ebaWarning: 'warning EBA',
    occurrences: 'Occurrences',
    row: 'ligne {row}',
    moreOccurrences: ' (Les {shown} premières sur {total}.)',
    severity: { BLOCKER: 'BLOQUANT', MAJOR: 'MAJEUR', MINOR: 'MINEUR', INFO: 'INFO' },
    why: "Pourquoi c'est important",
    what: 'Que faire',
    advice: "Le conseil de l'expert",
    where: 'Où',
    officialCodes: 'Codes utilisés par les autorités',
    provisional: 'sévérité provisoire',
    poValidated: 'sévérité fixée par les experts du projet',
    expectedIn: 'attendu dans {target}',
    origin: {
      OFFICIAL: 'règle officielle',
      PO_VALIDATED: 'contrôle expert',
      TECHNICAL: 'contrôle technique',
      DATA_QUALITY: 'qualité des données',
    },
    toConfirm: '(référence à confirmer)',
    reference: {
      regulatory: 'Source réglementaire',
      official_guide: 'Guide officiel',
      product: 'Contrôle du produit',
    },
  },
};

// SPDX-License-Identifier: EUPL-1.2
/** English texts of the interface. This file defines the keys every language must provide. */
export const en = {
  app: { version: 'Version {version}', colon: ': ', local: 'Local analysis · no data sent' },
  about: {
    button: 'About the engine',
    title: 'About the engine',
    loading: 'Loading…',
    error: 'The engine information could not be read. Check that the backend is running.',
    engine: 'Engine',
    version: 'Version {version}',
    taxonomy: 'EBA DORA taxonomy {version}',
    catalog: 'Catalogue of {count} findings · fingerprint {fingerprint}',
    sourcesTitle: 'Sources of the checks',
    sources: {
      dora: 'Regulation (EU) 2022/2554 (DORA)',
      its: 'Implementing Regulation (EU) 2024/2956 (register of information)',
      eba_codes: 'EBA, XBRL taxonomy 4.0 and technical documentation',
      eba_labels: 'EBA, list of possible values of the data fields',
      eba_rules: 'EBA, validation rules (release 4.4, phase 1)',
      eba_deactivations: 'EBA, deactivated validation rules',
    },
    scoresTitle: 'Scores',
    legalTitle: 'Legal notice',
    licenceTitle: 'Licence',
    notYet: 'To come.',
    close: 'Close',
  },
  language: { label: 'Language' },
  disclaimer: {
    title: 'Disclaimer',
    body: 'DORA QA is free software provided "as is", without warranty. Its findings and advice are indicative: they are based on the reading of the regulatory texts and on the experience of the project\'s experts, but they do not replace legal or regulatory advice and do not constitute an enforceable certificate of compliance. A register without findings may still be rejected by the competent authority. The reporting entity remains solely responsible for the content and submission of its register of information. The developer accepts no liability for the use of the results.',
    accept: 'I have read and accept this disclaimer',
    continue: 'Continue',
  },
  backend: {
    status: 'Backend status:',
    checking: 'Checking',
    ok: 'OK',
    unreachable: 'Unreachable',
    apiVersion: 'API version {version}',
    taxonomy: 'EBA taxonomy {version}',
    calling: 'Calling {url}',
    helpBefore: 'No valid answer from {url}. Check that the backend container is running with',
    helpAfter: ', then check again.',
    checkAgain: 'Check again',
  },
  gleif: {
    status: 'GLEIF:',
    copy: 'copy of {date}',
    unavailable: 'no copy installed, the GLEIF checks will not be performed',
    offline:
      'checks not available in this offline version (existence, status, country and ultimate parent of the LEI not checked against the GLEIF)',
    splashTitle: 'Online update in progress',
    splashBody: 'The tool is updating its copy of the GLEIF database online.',
    splashNoImport: 'It cannot accept a register for the moment.',
    splashConnecting: 'Connecting…',
    progress: '{received} MB of {total} MB ({percent} %)',
    splashCloses: 'This screen closes by itself when the update is finished.',
    failed: {
      title: 'The online update of the GLEIF copy failed',
      reasons: {
        network:
          'The tool could not reach GitHub, where the GLEIF copy is published: no Internet connection, or a firewall or company proxy blocks the connection.',
        no_access:
          'The published GLEIF copy could not be reached (repository not found or access refused).',
        no_release: 'No GLEIF copy is published at the moment.',
        github_error:
          'GitHub answered with an error or is temporarily unavailable (it may also be limiting the number of requests).',
        download_error: 'The download of the copy was refused or interrupted.',
        checksum:
          'The downloaded copy is incomplete or damaged (wrong fingerprint): it was not installed.',
        bad_release:
          'The published copy is incomplete or in an unexpected format: it was not installed.',
        too_long: 'The update took more than 15 minutes and was stopped (connection too slow).',
        interrupted: 'The update stopped before the end, without giving a reason.',
        internal: 'An unexpected error occurred during the update.',
      },
      kept: 'The analysis uses the copy already installed, dated {date}.',
      none: 'No copy is installed: the GLEIF checks will not be performed. The rest of the analysis works normally.',
      network:
        'If you are on a company network, ask your IT department to allow api.github.com and the GitHub download addresses, or use the offline version.',
      retry:
        'Restart DORA QA to try again. If the problem persists, report it on GitHub or to dora-qa@proton.me, quoting the code below.',
      code: 'Code: {code}',
    },
  },
  upload: {
    section: 'Register import',
    title: 'Deposit a register of information',
    help: 'Drop the ZIP package, or the XML envelope that contains it. The file is analysed on this machine and deleted as soon as the import ends.',
    fileLabel: 'Register file',
    choose: 'Choose a file',
    analysing: 'Analysing {name}',
  },
  errors: {
    importFailed: '{name} could not be imported.',
    network: 'The API at {url} did not answer. Check that the backend is running, then try again.',
    http: 'The import failed (HTTP {status}).',
  },
  result: {
    reassure: {
      title: 'Your register stays with you',
      points: [
        'Local analysis: the file is processed on this machine.',
        'No storage: it is deleted as soon as the analysis ends.',
        'No external call: nothing is sent to a third-party service.',
        'Every finding is explained, sourced, with the way to fix it.',
      ],
    },
    loading: {
      title: 'Your file is being validated…',
      help: 'The checks run locally and only take a few moments.',
    },
    restart: 'Restart the validator',
    checks: 'Checks',
    onlyFailed: 'Show only failed or warning checks',
    allPassed: 'All checks passed.',
    otherFindings: 'Other findings',
    tiles: {
      performed: 'Checks performed',
      rows: 'Rows analysed',
      failed: 'Failed',
      warnings: 'Warnings',
      passed: 'Passed',
    },
    score: {
      title: 'Provisional score',
      formula:
        'Weight earned {earned} / total weight {total}. A blocking check weighs more than a warning; a warning earns half its weight; a check that could not run because of an earlier failure earns nothing.',
      note: 'Internal quality indicator, with no regulatory value. It does not prejudge whether a competent authority will accept the register.',
      none: 'Not computed',
    },
    checkStatus: {
      PASSED: 'Passed',
      WARNING: 'Warning',
      FAILED: 'Failed',
      SKIPPED: 'Not run',
      NOT_EVALUATED: 'Not evaluated (missing column)',
    },
    section: 'Import result',
    heading: 'Import:',
    status: {
      SUCCESS: 'Success',
      SUCCESS_WITH_WARNINGS: 'Success with warnings',
      FAILED: 'Failed',
    },
    summary: {
      SUCCESS: 'The file is valid and its tables are loaded.',
      SUCCESS_WITH_WARNINGS:
        'The tables are loaded. Some findings should be corrected before submission.',
      FAILED: 'The file has blocking findings: it would be rejected as it is.',
    },
    counts: {
      tables: { one: '{count} table', other: '{count} tables' },
      rows: { one: '{count} row', other: '{count} rows' },
      blockers: { one: '{count} blocker', other: '{count} blockers' },
      majors: { one: '{count} major', other: '{count} majors' },
      minors: { one: '{count} minor', other: '{count} minors' },
    },
    package: 'Package',
    findings: 'Findings ({count})',
    noFinding: 'No finding.',
    tables: 'Tables ({count})',
    missingTemplates: 'Missing templates: {list}',
    identity: {
      file: 'File',
      source: 'Source',
      entity: 'Entity (LEI)',
      scope: 'Scope',
      referenceDate: 'Reference date',
      taxonomyVersion: 'Taxonomy version',
      currency: 'Currency',
      envelopeDomain: 'Envelope domain',
    },
    columns: {
      table: 'Table',
      file: 'File',
      rows: 'Rows',
      columns: 'Columns',
    },
  },
  overview: {
    title: 'In short',
    priorities: 'Priorities',
  },
  scores: {
    regulatory: 'Regulatory score',
    quality: 'Quality score',
    confidence: 'Confidence',
    regulatoryScope: 'Official rules and technical checks only.',
    qualityScope: 'Every check, expert advice included.',
    notEvaluated: 'not evaluated',
    weights: 'Weight earned {earned} / {total}, over {checks} checks.',
    notRun: 'Checks that could not be carried out: {list}.',
    provisional: {
      one: 'Includes {count} finding from a provisional rule.',
      other: 'Includes {count} findings from provisional rules.',
    },
    confidenceFull: 'Every check concerning the file ran, without any blocking finding.',
    confidenceBlocked: 'At least one blocking finding: the register would be rejected as it is.',
    confidenceNotRun: 'Not evaluated: some checks could not be carried out ({list}).',
    warning:
      'Internal quality indicators, without regulatory value. They do not prejudge the acceptance of the register by a competent authority.',
    how: 'How are these scores calculated?',
    formula: {
      weight:
        'Each check weighs the weight of its most serious finding: blocking 5, major 3, minor 1, information 1.',
      earned:
        'A passed check earns its full weight, a check with warnings half of it, a failed check (at least one blocking finding) nothing.',
      notRun:
        'A check that concerns the file but did not run, or could not read a column, earns nothing and stays in the total: a file that stops early cannot look good.',
      outOfScope:
        'A check that does not concern the file (an envelope check on a ZIP) is left out of the total.',
      result:
        'Score = weight earned / total weight, from 0 to 100. The regulatory score keeps official rules and technical checks only; the quality score keeps every check. Confidence is 0 as soon as one check fails on a blocking finding.',
    },
  },
  exportDialog: {
    open: 'Export the findings',
    title: 'Export the findings shown',
    scope: {
      one: '{count} finding, with every occurrence, the filters of the screen applied.',
      other: '{count} findings, with every occurrence, the filters of the screen applied.',
    },
    warning:
      'This export contains values from your register. It is created on this computer and kept nowhere by the application.',
    format: 'Format',
    csv: 'CSV (Excel)',
    jsonl: 'JSON Lines',
    withoutValues: 'Leave out the values from the register',
    cancel: 'Cancel',
    download: 'Download',
  },
  concentration: {
    title: 'Concentration indicators',
    subtitle:
      'Reading aids on the dependency on providers: they never produce a finding nor change a score.',
    notApplicable: 'Not applicable: the register has no row in B_02.02.',
    insufficient: 'Could not be calculated: the data of B_02.02 is not sufficient.',
    summary: {
      one: '{count} direct provider over {rows} rows of B_02.02. Herfindahl-Hirschman index: {hhi}.',
      other:
        '{count} direct providers over {rows} rows of B_02.02. Herfindahl-Hirschman index: {hhi}.',
    },
    hhiHelp:
      'From 0 to 10,000; 10,000 means a single provider. Usual benchmarks: under 1,500 low concentration, over 2,500 high concentration.',
    mainProviders: 'Main providers (share of the rows)',
    criticalFunctions: {
      one: '{count} critical or important function',
      other: '{count} critical or important functions',
    },
    noSingleProvider: 'No critical or important function rests on a single direct provider.',
    singleProvider: {
      one: '{count} critical or important function rests on a single direct provider: {list}.',
      other: '{count} critical or important functions rest on a single direct provider: {list}.',
    },
    byServiceType: 'By type of ICT service',
    byHeadquarters: 'By country of the head office of the provider',
    byProvision: 'By country where the service is provided',
    unknown: 'not filled in',
  },
  explorer: {
    origin: 'Origin',
    status: 'Status',
    statuses: {
      CONFIRMED: 'confirmed severity',
      PROVISIONAL: 'provisional severity',
      PO_VALIDATED: 'severity set by the project experts',
    },
    view: 'View',
    viewAll: 'All findings',
    viewRegulatory: 'Regulatory view',
    viewExpert: 'Expert view',
    moreExpert: {
      one: '{count} more expert advice finding in the expert view.',
      other: '{count} more expert advice findings in the expert view.',
    },
    expertBanner:
      'Expert advice is stricter than the official rules: it is never a regulatory non-compliance.',
    all: 'All',
    severity: 'Severity',
    category: 'Category',
    check: 'Check',
    table: 'Table',
    row: 'Row',
    column: 'Column',
    reset: 'Clear filters',
    count: { one: '{count} of {total} findings shown', other: '{count} of {total} findings shown' },
    none: 'No finding matches these filters.',
  },
  finding: {
    showAll: 'Show all {total}',
    exportCsv: 'Export to CSV',
    loadFailed:
      'All occurrences could not be read: the analysis is no longer in memory (30 minutes, two analyses at most). Run the analysis again.',
    csv: {
      code: 'Code',
      table: 'Table',
      row: 'Row',
      column: 'Column',
      value: 'Value',
      targetTable: 'Expected table',
      targetColumn: 'Expected column',
      side: 'Side',
    },
    technicalDetails: 'Technical details',
    ebaWarning: 'EBA warning',
    occurrences: 'Where it occurs',
    row: 'row {row}',
    moreOccurrences: ' (First {shown} of {total}.)',
    severity: { BLOCKER: 'BLOCKER', MAJOR: 'MAJOR', MINOR: 'MINOR', INFO: 'INFO' },
    why: 'Why it matters',
    what: 'What to do',
    advice: 'Expert advice',
    where: 'Where',
    officialCodes: 'Codes used by the authorities',
    provisional: 'provisional severity',
    poValidated: 'severity set by the project experts',
    expectedIn: 'expected in {target}',
    origin: {
      OFFICIAL: 'official rule',
      PO_VALIDATED: 'expert check',
      TECHNICAL: 'technical check',
      DATA_QUALITY: 'data quality',
    },
    toConfirm: '(reference to be confirmed)',
    reference: {
      regulatory: 'Regulatory source',
      official_guide: 'Official guidance',
      product: 'Product check',
    },
  },
};

/** Shape of a dictionary: same keys as English, any text. */
type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };
export type Dictionary = Widen<typeof en>;

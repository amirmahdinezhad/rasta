export function buildPurpose({ currentVersion, requestedVersion, requested = 'test' }) {
    if (!['test', 'release'].includes(requested)) throw Error('Use RASTA_LOCAL_CHECKS=test or release.');
    const full = requested === 'release' || requestedVersion !== currentVersion;
    return {
        purpose: full ? 'release-candidate' : 'local-test',
        full,
        reason: requestedVersion !== currentVersion ? 'version-change' : requested,
        skipped: full ? [] : ['security-scans', 'full-unit-suite', 'browser-and-native-integration-suites',
            'per-connection-installation-rehearsals', 'repeated-per-connection-archive-extraction'],
    };
}

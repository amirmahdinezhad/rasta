import { launcherTargets } from '../bin/lib/t3-launcher-install.js';
import { targetReleaseConfiguration } from '../bin/lib/targets.js';

export function connectionBuildConfiguration(config, target, { launcherTrial = false, releaseBuildId } = {}) {
    const connection = targetReleaseConfiguration(config, target);
    // Use separate apps by default; Claude's debugger adapter remains opt-in.
    const launcher = launcherTargets.includes(target) && (target !== 'claude' || launcherTrial);
    if (launcher) connection.launcherOnly = true;
    if (launcher) connection.launcherTarget = target;
    if (launcher && target === 'claude') connection.claudeInspector = true;
    if (releaseBuildId) connection.libraryUpdatesOnly = true;
    return connection;
}

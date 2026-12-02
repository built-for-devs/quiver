/**
 * Integrations config storage (lib/db/integrations.ts)
 *
 * What it does: Persists the workspace's integrations config (category ->
 *   tool -> field mapping) under the `integrations` workspace setting. The
 *   ONE writer of that key. Shape and validation: lib/integrations/config.ts.
 *
 * What it reads from: the workspace settings (lib/db/workspace-settings.ts).
 *
 * What it produces: `getIntegrations`, `setIntegration`, `removeIntegration`,
 *   `IntegrationLimitError`.
 *
 * Edge cases:
 *   - Every write is a locked read-modify-write of the whole key, so two
 *     categories written at once never lose each other.
 *   - The category cap is checked inside the lock.
 */

import { LOCK_NAMES, withWorkspaceLock } from '@/lib/db/workspace-lock';
import { readSetting, writeSetting } from '@/lib/db/workspace-settings';
import {
  MAX_INTEGRATION_CATEGORIES,
  parseIntegrations,
  type IntegrationEntry,
  type IntegrationsConfig,
} from '@/lib/integrations/config';

const SETTINGS_KEY = 'integrations';

export async function getIntegrations(): Promise<IntegrationsConfig> {
  return parseIntegrations(await readSetting(SETTINGS_KEY));
}

export class IntegrationLimitError extends Error {}

export async function setIntegration(category: string, entry: IntegrationEntry): Promise<IntegrationsConfig> {
  return withWorkspaceLock(LOCK_NAMES.settings, async (tx) => {
    const current = parseIntegrations(await readSetting(SETTINGS_KEY, tx));
    if (!Object.hasOwn(current, category) && Object.keys(current).length >= MAX_INTEGRATION_CATEGORIES) {
      throw new IntegrationLimitError(`At most ${MAX_INTEGRATION_CATEGORIES} integration categories.`);
    }
    const next: IntegrationsConfig = Object.assign(Object.create(null), current, { [category]: entry });
    await writeSetting(SETTINGS_KEY, next, tx);
    return next;
  });
}

export async function removeIntegration(category: string): Promise<IntegrationsConfig> {
  return withWorkspaceLock(LOCK_NAMES.settings, async (tx) => {
    const current = parseIntegrations(await readSetting(SETTINGS_KEY, tx));
    if (!Object.hasOwn(current, category)) return current;
    const next = Object.fromEntries(Object.entries(current).filter(([key]) => key !== category));
    await writeSetting(SETTINGS_KEY, next, tx);
    return next;
  });
}

#!/usr/bin/env node
/**
 * Run a scheduled job from the command line (scripts/run-cron.mjs)
 *
 * Usage: node scripts/run-cron.mjs <job>
 *   In the Docker image: `quiver cron <job>`, for example
 *   `quiver cron pattern-report`.
 *
 * Reads QUIVER_URL (else NEXT_PUBLIC_APP_URL) and CRON_SECRET from the
 * environment, calls the job's route once (scripts/cron-trigger.mjs) and
 * exits: 0 on success, 1 on any failure, so a host's cron history shows a
 * failed run as failed. Railway requires a cron service to exit when done.
 */

import { CRON_JOBS, triggerCron } from './cron-trigger.mjs';

const job = process.argv[2];
if (!job) {
  console.error(`Usage: node scripts/run-cron.mjs <job>\nJobs: ${Object.keys(CRON_JOBS).join(', ')}`);
  process.exit(1);
}

const result = await triggerCron(job, {
  baseUrl: process.env.QUIVER_URL || process.env.NEXT_PUBLIC_APP_URL,
  secret: process.env.CRON_SECRET,
});

if (result.ok) {
  console.log(`[cron] ${result.message}`, JSON.stringify(result.body));
  process.exit(0);
}
console.error(`[cron] ${result.message}`);
process.exit(1);

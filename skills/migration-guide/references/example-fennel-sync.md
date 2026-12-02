# Example: Migration guide for Fennel Sync

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Fennel Sync is an invented company: managed change data capture from Postgres to webhooks and warehouses. The alternative, Relaywire, is also invented: a self-hosted CDC daemon. All commands and versions are invented for this example.

## Title block

# Migration guide: Relaywire to Fennel Sync

Audience: data-platform-leads · Relaywire 2.3 to 2.6 · Fennel Sync 1.8 or higher · 27 Nov 2026 · Owner: Ines Calloway · Quiver: content/fen-0091

## 1. Who this is for

This guide moves a Postgres source from a self-hosted Relaywire daemon to Fennel Sync, including slots, filters and webhook sinks. It leaves out warehouse sinks other than Postgres and Relaywire's plugin system.

People in interviews gave three reasons: they run the daemon on a node that nobody wants to own (research R-31, R-34), replication slots filled the disk during a sink outage (quote Q-212), and upgrades required a restart that dropped events (R-34).

Do not use this guide if you rely on Relaywire's custom Lua transforms (Fennel Sync has no equivalent, see section 7) or run Postgres below version 12.

## 2. Concept map

| Alternative term | Product term | Relationship | Difference | Source |
|---|---|---|---|---|
| pipeline | stream | same | Names differ only | Relaywire docs /config/pipelines; Fennel docs /streams |
| slot | slot | different | Relaywire creates the slot on start; Fennel Sync creates it when the stream is enabled | Fennel docs /streams#slots |
| filter expression | row filter | different | Fennel Sync filters use SQL `WHERE` syntax, Relaywire uses its own expression language | Fennel docs /filters |
| sink: http | webhook destination | same | Retries are configured per destination | Fennel docs /destinations |
| transform (Lua) | none | none | See section 7 | Relaywire docs /transforms |

## 3. Before you start

- Postgres 12 or higher with `wal_level = logical`.
- A Fennel Sync API token with the `streams:write` scope, exported as `FENNEL_TOKEN`.
- The Fennel CLI, version 1.8 or higher.

Inventory your Relaywire pipelines:

```
relaywire pipelines list --format json
```

## 4. Steps

1. Install the CLI and confirm the version.

   ```
   npm install --global @fennel-sync/cli
   fennel --version
   ```
   Expected: a version number of 1.8.0 or higher.

2. Create the stream from your Relaywire pipeline's source settings.

   ```
   fennel streams create --name orders --database-url "$DATABASE_URL" --tables public.orders
   ```
   Expected: a stream id beginning `str_` and status `disabled`.

3. Add the row filter that replaces your Relaywire filter expression. A Relaywire expression `status == 'paid'` becomes:

   ```
   fennel filters set str_123 --table public.orders --where "status = 'paid'"
   ```
   Expected: `filter saved`.

4. Add the webhook destination and enable the stream. Fennel Sync creates its own slot, so the Relaywire slot keeps running during the dual-run.

   ```
   fennel destinations add str_123 --type webhook --url https://example.com/hooks/orders
   fennel streams enable str_123
   ```
   Expected: status `running`.

## 5. Verification

| Check | Command or action | Expected result |
|---|---|---|
| Both systems deliver | Update one row in `public.orders` | Your endpoint receives one event from each system |
| Counts match | `fennel streams stats str_123` and your Relaywire metrics page | Delivered counts differ by no more than the events in flight |

## 6. Cutover and rollback

Pattern: dual-run, then switch. Risk: duplicate events during the dual-run, so deduplicate on the `event_id` field Fennel Sync sends.

Cutover:

1. Point consumers at Fennel Sync's events only.
2. Stop the Relaywire daemon: `relaywire stop`.
3. Drop its slot: `SELECT pg_drop_replication_slot('relaywire_orders');`

Rollback:

1. Start the daemon: `relaywire start`.
2. Disable the stream: `fennel streams disable str_123`.
3. Events delivered by Fennel Sync after cutover are not replayed to Relaywire. Export them first with `fennel events export str_123 --since 2026-11-27T00:00:00Z`.

## 7. What does not carry over

| Alternative capability | Status in the product | Workaround | Source |
|---|---|---|---|
| Lua transforms | none | Transform in the consumer | Relaywire docs /transforms |
| Sinks to Kafka | none | Webhook destination to a Kafka REST proxy | Fennel docs /destinations |

## 8. Sources

| Statement or command | Source | Read on |
|---|---|---|
| Relaywire creates the slot on start | Relaywire docs /config/pipelines | 25 Nov 2026 |
| Fennel CLI commands in section 4 | repo fennel-sync/cli, `src/commands/` | 27 Nov 2026 |
| Reasons people move | R-31, R-34, Q-212 | 27 Nov 2026 |

## Open decisions

1. Publish the guide with the Kafka gap in section 7? Recommend: yes. Three of eleven interviewed Relaywire users sink to Kafka and would find the gap on their own.
2. Skipped: a section on moving custom Lua transforms. Reason: no equivalent exists, and a workaround guide would need a second product.

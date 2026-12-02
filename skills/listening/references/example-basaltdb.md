# Example: Signals report for Basaltdb

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Basaltdb is an invented company that sells an embedded analytical database for desktop and CLI tools.

## Title block

# Signals: embedded analytics, "duckdb alternative", "query parquet from a CLI"

Audience: tool-builder · Window 2025-08-01 to 2025-08-08 · 2025-08-08 · Adapters: listening (Common Room), ai-visibility; Treg not connected · 2 reply drafts · Quiver: artifacts/sig-0102

## 1. Coverage

| Source | Watched | Read | Already seen | Kept |
|---|---|---|---|---|
| Keywords: embedded analytics, parquet CLI | listening | 84 | 31 | 9 |
| Competitor: Duckmark | listening | 22 | 6 | 3 |
| Cited threads, visibility run 2025-08-04 | visibility history | 7 | 0 | 3 |
| Treg web monitoring | not connected | | | would add forum and newsletter sites the listening tool does not cover |

## 2. Reply-worthy threads

| # | Platform | Thread | Cited | Fit | Age | Reach | Recommend |
|---|---|---|---|---|---|---|---|
| 1 | Reddit | "Fast way to query 2 GB of parquet from a Go CLI?" (reddit.example.com/r/golang/9ab1) | yes (prompt: "best embedded database for a CLI") | high | 5 days | 44 replies | yes |
| 2 | LinkedIn | "We rewrote our reporting export in Rust, here is why" (linkedin.example.com/p/77) | no | high | 2 days | 120 reactions | yes |
| 3 | Reddit | "Duckmark segfault on Windows" (reddit.example.com/r/datascience/4ce2) | no | low | 9 days | 6 replies | no |

## 3. Reply drafts

**Thread 1.** Question: how to query large parquet files from a Go CLI.

> Two options that work without a server: read it with a columnar reader and filter in memory if you only need a few columns, or embed an analytical engine and query the file in place. I work on Basaltdb, which is built for that second case: it opens a parquet file from a Go binary with one call and does not copy it. If memory is the limit, the first option is simpler.

Claims: "opens a parquet file with one call" (proofPoints: quickstart page, 2025-06 release notes). Posted by: Imani Coleman, by hand; Reddit is not covered by the social adapter.

**Thread 2.** Question: the author asks how others export large reports.

> We hit the same wall with reporting exports. The change that helped most was querying the stored columns directly rather than loading rows. I work at Basaltdb and we ship an embedded engine for this; the write-up of that pattern is here: <docs link>.

Claims: none beyond the pattern; the link was asked for in the author's last comment. Posted by: the social adapter (LinkedIn).

## 4. Themes

| Theme | Authors | Threads | Platforms | Sentiment | Entry |
|---|---|---|---|---|---|
| "I just want to query the file, not run a server" | 6 | 4 | Reddit, LinkedIn | negative about servers | research/0602 |
| "segfaults on Windows with a competing tool" | 3 | 2 | Reddit | negative | research/0603 |

## 5. Competitor signals

| Competitor | Signal | Quote | URL | Date |
|---|---|---|---|---|
| Duckmark | Windows crash reports | "Crashes on startup on Windows 11 with the new build." | reddit.example.com/r/datascience/4ce2 | 2025-07-30 |

## 6. Dropped

| Reason | Count |
|---|---|
| not in audience | 11 |
| solved | 8 |
| stale | 6 |
| poor fit | 5 |
| locked | 1 |

## Open decisions

1. Post the Reddit reply to "Fast way to query 2 GB of parquet from a Go CLI?" Recommend: yes, because an assistant cited this thread for "best embedded database for a CLI".
2. Post the LinkedIn reply to "We rewrote our reporting export in Rust"? Recommend: yes, because the author asked for a write-up.

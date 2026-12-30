#!/bin/sh
# Entry point of the Quiver image (installed as /usr/local/bin/quiver).
#
#   quiver start         run the web app (the default)
#   quiver migrate       apply pending database migrations, then exit
#   quiver cron <job>    call a scheduled job's route once, then exit
#
# Anything else runs as a plain command, so `quiver migrate` works whether a
# host runs it through this entry point or in a shell (Railway's pre-deploy and
# cron commands).
set -e

command="${1:-start}"
case "$command" in
  start)
    exec node server.js
    ;;
  migrate)
    if [ -z "$DIRECT_URL" ]; then
      echo "quiver migrate: set DIRECT_URL to a direct (or session pooler) connection as the table owner. See docs/self-hosting.md." >&2
      exit 1
    fi
    exec prisma migrate deploy --schema prisma/schema.prisma
    ;;
  cron)
    shift
    exec node scripts/run-cron.mjs "$@"
    ;;
  *)
    # One argument holding a whole command line ("quiver migrate") runs
    # through the shell; separate arguments run as given.
    if [ "$#" -eq 1 ]; then
      exec sh -c "$1"
    fi
    exec "$@"
    ;;
esac

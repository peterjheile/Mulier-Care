#!/bin/sh
# Runs once, when the Mulier Care Postgres volume is first initialized.
set -eu
: "${APP_DB_PASSWORD:?APP_DB_PASSWORD is required}"

psql --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" \
  --set=ON_ERROR_STOP=1 --set=app_password="$APP_DB_PASSWORD" <<'SQL'
CREATE ROLE mulier_care_app WITH LOGIN PASSWORD :'app_password'
  NOSUPERUSER NOCREATEDB NOCREATEROLE;
ALTER DATABASE mulier_care OWNER TO mulier_care_app;
ALTER SCHEMA public OWNER TO mulier_care_app;
SQL

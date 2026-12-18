#!/bin/sh
# Start a throwaway local MediaWiki with the BenangMerah extension and the sample proposals.
# Needs Docker and docs/data/groups.json (run pipeline/group.py first).
# Open http://localhost:8080/index.php/Bus_sekolah_gratis_dari_desa afterwards.
set -e
cd "$(dirname "$0")/.."
ROOT="$(pwd)"
NAME=benang-merah-wiki

docker rm -f "$NAME" >/dev/null 2>&1 || true
docker run -d --name "$NAME" -p 8080:80 \
  -v "$ROOT/extension/BenangMerah:/var/www/html/extensions/BenangMerah:ro" \
  -v "$ROOT/docs/data:/benang-merah-data:ro" \
  -v "$ROOT/data:/benang-merah-proposals:ro" \
  -v "$ROOT/mediawiki-demo/logo.svg:/var/www/html/resources/assets/benang-merah-logo.svg:ro" \
  mediawiki:1.43 >/dev/null

# Local admin account for this throwaway wiki only. The password is random and never needed:
# pages are created with maintenance scripts.
PASS="$(LC_ALL=C tr -dc 'A-Za-z0-9' </dev/urandom | head -c 24)"
docker exec "$NAME" sh -c "mkdir -p /var/www/data && chown www-data /var/www/data && \
  php maintenance/run.php install --dbtype sqlite --dbpath /var/www/data --server http://localhost:8080 \
  --scriptpath '' --lang en --pass '$PASS' 'Benang Merah demo' admin >/dev/null && \
  chown -R www-data /var/www/data && \
  printf '%s\n' \"wfLoadExtension( 'BenangMerah' );\" \"\\\$wgBenangMerahDataFile = '/benang-merah-data/groups.json';\" \"\\\$wgLogos = [ 'icon' => '/resources/assets/benang-merah-logo.svg' ];\" >> LocalSettings.php"

# One wiki page per proposal, written in its own language.
docker exec "$NAME" php -r '
foreach (file("/benang-merah-proposals/proposals.jsonl") as $line) {
  $p = json_decode($line, true);
  if (!$p) continue;
  $body = $p["text"] . "\n\n[[Category:Proposals]]";
  $cmd = "php /var/www/html/maintenance/run.php edit --summary " . escapeshellarg("Sample proposal") . " " . escapeshellarg($p["title"]);
  $h = popen($cmd . " >/dev/null", "w"); fwrite($h, $body); pclose($h);
}'
docker exec "$NAME" chown -R www-data /var/www/data
echo "Wiki running at http://localhost:8080 (stop with: docker rm -f $NAME)"

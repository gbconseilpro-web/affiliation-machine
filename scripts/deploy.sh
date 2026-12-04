#!/bin/bash
set -e
APP_DIR="/home/ubuntu/affiliation-machine"
PM2_NAME="affiliation-machine"
SITE_URL="https://facturationpro.com"
echo "=============================="
echo "==> DEPLOY START: $(date)"
echo "=============================="
cd "$APP_DIR"
echo "==> [1/6] Repertoire : $APP_DIR"
echo "==> [2/6] Git pull..."
git pull origin main
echo "==> [3/6] rm -rf node_modules .next && npm ci (toutes les dependances)..."
rm -rf node_modules .next && npm ci
echo "==> [4/6] npm run build..."
npm run build
if [ ! -f ".next/standalone/server.js" ]; then
  echo "ERREUR : .next/standalone/server.js absent apres le build !"
  echo "Le deploiement est annule. PM2 conserve l ancienne version."
  exit 1
fi
echo "==>       .next/standalone/server.js OK"
echo "==> [5/6] Copie des fichiers statiques..."
cp -r .next/static .next/standalone/.next/static
cp -r public .next/standalone/public
echo "==> [6/6] Redemarrage PM2..."
pm2 restart "$PM2_NAME" || pm2 start .next/standalone/server.js --name "$PM2_NAME" --env production
pm2 save
sleep 5  # Attente demarrage Next.js avant la section IndexNow
echo "=============================="
echo "==> DEPLOY OK: $(date)"
echo "==> Site : $SITE_URL"
echo "=============================="

# IndexNow : notification automatique apres chaque deploiement reussi
# set +e : IndexNow est optionnel, un echec ne doit pas bloquer le deploy
set +e
INDEXNOW_KEY="ab66357b2f72bb572bae7e1a050bb4d7caecf8a25bc683b9e3f2ce23a1f49864"
PORT=3000
URLS=$(curl -s "http://127.0.0.1:$PORT/sitemap.xml" | grep -o '<loc>[^<]*</loc>' | sed 's#</*loc>##g' | grep -v '/images/' || true)
if [ -n "$URLS" ]; then
  JSON_URLS=$(printf '%s\n' $URLS | sed 's/.*/\"&\"/' | paste -sd, -)
  PAYLOAD="{\"host\":\"facturationpro.com\",\"key\":\"$INDEXNOW_KEY\",\"keyLocation\":\"https://facturationpro.com/$INDEXNOW_KEY.txt\",\"urlList\":[$JSON_URLS]}"
  IN_CODE=$(curl -s -o /dev/null -w "%{http_code}" -m 20 -X POST "https://api.indexnow.org/indexnow" \
    -H "Content-Type: application/json; charset=utf-8" --data "$PAYLOAD" || echo "000")
  echo "==> IndexNow : $(printf '%s\n' $URLS | wc -l) URL envoyees, reponse $IN_CODE (200 ou 202 = acceptees)"
fi

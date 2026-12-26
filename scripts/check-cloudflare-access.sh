#!/bin/sh
set -eu

fail() {
  echo "::error::$1"
  exit 1
}

case "$DEPLOY_HOST" in
  *[!A-Za-z0-9.-]*) fail 'DEPLOY_HOST 只能填網域，不可包含 https://、斜線、空格或換行' ;;
esac
case "$CF_ACCESS_CLIENT_ID" in
  *[!A-Za-z0-9.]*) fail 'CF_ACCESS_CLIENT_ID 含有多餘字元，請只填 xxxx.access，不含標頭名稱、空格或換行' ;;
  *.access) ;;
  *) fail 'CF_ACCESS_CLIENT_ID 必須以 .access 結尾' ;;
esac
case "$CF_ACCESS_CLIENT_SECRET" in
  *[!A-Za-z0-9]*) fail 'CF_ACCESS_CLIENT_SECRET 含有多餘字元，請確認沒有標頭名稱、空格或換行' ;;
esac

response_file="$(mktemp)"
trap 'rm -f "$response_file"' EXIT

status="$(curl --silent --show-error --max-time 30 --output "$response_file" --write-out '%{http_code}' \
  --header "CF-Access-Client-Id: $CF_ACCESS_CLIENT_ID" \
  --header "CF-Access-Client-Secret: $CF_ACCESS_CLIENT_SECRET" \
  "https://$DEPLOY_HOST")" || fail '無法連線到 DEPLOY_HOST，請確認網域是否正確'

echo "Cloudflare 回應狀態碼：$status"

if grep -qiE 'you have been blocked|error code: 1020|just a moment' "$response_file"; then
  fail '被 Cloudflare 安全規則擋下，請檢查 Security rules 的例外是否包含這組 Client ID 與網域'
fi

case "$status" in
  301 | 302 | 303) fail 'Cloudflare Access 未接受 Service Token，請檢查是否過期、Secret 是否正確，以及政策是否為 Service Auth' ;;
  401 | 403) fail '被 Cloudflare 拒絕，請檢查 Access 政策是否包含這組 Service Token，並查看 Security Events' ;;
  530) fail 'Cloudflare Tunnel 沒有連線，請檢查 VM 上的 cloudflared 與 Tunnel 設定' ;;
esac

echo '未被 Cloudflare 安全規則或 Access 擋下'

#!/usr/bin/env bash
# Build, check and sign the CEP panel on macOS, as one .zxp.
#
#   ZXP_SIGN_CMD=<ZXPSignCmd> ZXP_CERT=<cert.p12> ZXP_CERT_PASSWORD_FILE=<file> \
#     scripts/package-zxp-macos.sh <output.zxp>
#
# The certificate is created (self-signed) when the file does not exist.
# The password is read from its file and never printed.
set -euo pipefail

fail() { printf 'package-zxp-macos: %s\n' "$1" >&2; exit 1; }

output="${1:-}"
[[ -n "$output" ]] || fail 'usage: package-zxp-macos.sh <output.zxp>'
sign_cmd="${ZXP_SIGN_CMD:?set ZXP_SIGN_CMD}"
cert="${ZXP_CERT:?set ZXP_CERT}"
password_file="${ZXP_CERT_PASSWORD_FILE:?set ZXP_CERT_PASSWORD_FILE}"
tsa="${ZXP_TSA-http://timestamp.digicert.com}"
[[ -x "$sign_cmd" ]] || fail "not executable: $sign_cmd"
[[ -s "$password_file" ]] || fail "missing password file: $password_file"
[[ ! -e "$output" ]] || fail "already exists: $output"

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)"
version="$(node -p 'JSON.parse(require("fs").readFileSync(process.argv[1], "utf8")).version' \
  "$repo_root/plugin/panel/package.json")"
stage="$(mktemp -d "${TMPDIR:-/tmp}/ae-mcp-zxp.XXXXXX")"
trap 'rm -rf "$stage"' EXIT

echo "[1/5] Checking that the built panel matches its source (v$version)"
[[ -d "$repo_root/plugin/panel/node_modules" ]] || (cd "$repo_root/plugin/panel" && npm ci --no-audit --no-fund)
node "$repo_root/plugin/panel/verify-bundle.mjs"

echo '[2/5] Staging the panel'
for part in client CSXS host icons jsx shared; do
  rsync -a --exclude node_modules --exclude tests --exclude '*.test.js' --exclude .DS_Store \
    "$repo_root/plugin/$part/" "$stage/$part/"
done

echo '[3/5] Installing the server packages'
(cd "$stage/host" && npm ci --omit=dev --no-audit --no-fund)
rm -rf "$stage/host/node_modules/.bin"

echo '[4/5] Checking the package content'
node "$repo_root/scripts/package/verify-windows-zxp-stage.mjs" --stage "$stage" --version "$version"

echo '[5/5] Signing'
password="$(<"$password_file")"
if [[ ! -e "$cert" ]]; then
  "$sign_cmd" -selfSignedCert US CA ae-mcp ae-mcp "$password" "$cert" -validityDays 3650
  chmod 600 "$cert"
fi
mkdir -p "$(dirname "$output")"
if [[ -n "$tsa" ]]; then
  "$sign_cmd" -sign "$stage" "$output" "$cert" "$password" -tsa "$tsa"
else
  "$sign_cmd" -sign "$stage" "$output" "$cert" "$password"
fi
"$sign_cmd" -verify "$output" -certInfo
(cd "$(dirname "$output")" && shasum -a 256 "$(basename "$output")" > "$(basename "$output").sha256")
cat "$output.sha256"

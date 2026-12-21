#!/usr/bin/env bash
set -euo pipefail

repo_root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)
work_dir=$(mktemp -d)
trap 'rm -rf -- "$work_dir"' EXIT
mkdir "$work_dir/bundled" "$work_dir/kit"
cp "$repo_root/files/home/.pi/agent/models.json" "$work_dir/kit/"

list_mistral_ids() {
  MISTRAL_API_KEY=catalog-test-key pi --agent-dir "$1" --offline --no-approve --list-models mistral |
    awk '$1 == "mistral" { print $2 }' | LC_ALL=C sort
}

list_mistral_ids "$work_dir/bundled" > "$work_dir/bundled-ids"
test -s "$work_dir/bundled-ids"
printf '%s\n' mistral-5-flash | LC_ALL=C sort -u "$work_dir/bundled-ids" - > "$work_dir/expected-ids"
list_mistral_ids "$work_dir/kit" > "$work_dir/kit-ids"
diff -u "$work_dir/expected-ids" "$work_dir/kit-ids"
echo 'Offline catalog includes Mistral 5 Flash and all bundled Mistral models.'

#!/usr/bin/env bash
# Run only by the manually approved production workflow, as an existing deploy user.
set -euo pipefail
base="$1"
release="$2"
[[ "$base" =~ ^/var/www/[a-zA-Z0-9._-]+$ ]] || exit 2
[[ "$release" =~ ^[a-f0-9]{40}-[0-9]+-[0-9]+$ ]] || exit 2
# Prevent path escape through administrator-created symlinks.
[[ ! -L "$base" && ! -L "$base/releases" && ! -L "$base/shared" ]] || exit 2
mkdir -p "$base/releases" "$base/shared"
archive="$base/shared/$release.tar.gz"
expected="$(cat "$base/shared/$release.sha256")"
[[ "$expected" =~ ^[a-f0-9]{64}$ ]] || exit 2
printf '%s  %s\n' "$expected" "$archive" | sha256sum -c -
# Only CI-created archive entries are accepted, no absolute/traversal entries.
if tar -tzf "$archive" | grep -Eq '(^/|(^|/)\.\.(/|$))'; then exit 2; fi
target="$base/releases/$release"
mkdir "$target"
tar -xzf "$archive" -C "$target" --no-same-owner --no-same-permissions
test -f "$target/index.html"
test -f "$target/en/support/index.html"
test -f "$target/es/account-deletion/index.html"
test -f "$target/404.html"
chmod -R u=rwX,go=rX "$target"
if [[ -e "$base/current" && ! -L "$base/current" ]]; then echo 'current must be a symlink'; exit 2; fi
ln -s "releases/$release" "$base/.current-$release"
mv -Tf "$base/.current-$release" "$base/current"
echo "Activated release $release. Previous release directories retained for rollback."

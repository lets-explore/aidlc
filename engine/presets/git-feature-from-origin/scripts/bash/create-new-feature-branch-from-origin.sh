#!/usr/bin/env bash
set -euo pipefail

repo_root="$(git rev-parse --show-toplevel 2>/dev/null)" || {
  echo "Error: current directory is not a Git repository." >&2
  exit 1
}
cd "$repo_root"

base_branch="${GIT_BASE_BRANCH:-}"
if [[ -z "$base_branch" ]]; then
  remote_head="$(git ls-remote --symref origin HEAD 2>/dev/null | awk '$1 == "ref:" && $3 == "HEAD" && $2 ~ /^refs\/heads\// { sub("^refs/heads/", "", $2); print $2; exit }' || true)"
  if [[ -n "$remote_head" ]]; then
    base_branch="$remote_head"
  fi
fi
if [[ -z "$base_branch" ]]; then
  origin_head="$(git symbolic-ref --quiet --short refs/remotes/origin/HEAD 2>/dev/null || true)"
  if [[ "$origin_head" == origin/* ]]; then
    base_branch="${origin_head#origin/}"
  fi
fi
if [[ -z "$base_branch" ]]; then
  upstream="$(git rev-parse --abbrev-ref --symbolic-full-name '@{upstream}' 2>/dev/null || true)"
  if [[ "$upstream" == origin/* ]]; then
    base_branch="${upstream#origin/}"
  fi
fi
if [[ -z "$base_branch" ]]; then
  echo "Error: could not determine the origin base branch; set GIT_BASE_BRANCH explicitly." >&2
  exit 1
fi
if [[ "$base_branch" == -* ]]; then
  echo "Error: base branch must not begin with '-'." >&2
  exit 1
fi

git check-ref-format --branch "$base_branch" >/dev/null || {
  echo "Error: invalid base branch name: $base_branch" >&2
  exit 1
}

base_ref="refs/remotes/origin/$base_branch"
git fetch --prune origin "+refs/heads/$base_branch:$base_ref" || {
  echo "Error: failed to fetch origin/$base_branch; no branch was created." >&2
  exit 1
}
git show-ref --verify --quiet "$base_ref" || {
  echo "Error: fetched remote branch origin/$base_branch was not found; no branch was created." >&2
  exit 1
}

generator="$repo_root/.specify/extensions/git/scripts/bash/create-new-feature-branch.sh"
if [[ ! -f "$generator" ]]; then
  echo "Error: Git extension branch generator was not found: $generator" >&2
  exit 1
fi

generator_output="$("$generator" --json --dry-run "$@")" || {
  echo "Error: Git extension failed to generate a feature branch name." >&2
  exit 1
}
branch_name="$(printf '%s\n' "$generator_output" | sed -n 's/.*"BRANCH_NAME"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p')"
feature_number="$(printf '%s\n' "$generator_output" | sed -n 's/.*"FEATURE_NUM"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p')"
if [[ -z "$branch_name" || -z "$feature_number" ]]; then
  echo "Error: Git extension returned invalid branch-name JSON; no branch was created." >&2
  exit 1
fi

checkout_output="$(git checkout -b "$branch_name" "$base_ref" 2>&1)" || {
  echo "Error: failed to create '$branch_name' from origin/$base_branch: $checkout_output" >&2
  exit 1
}

if [[ "${1:-}" == "--json" ]]; then
  printf '{"BRANCH_NAME":"%s","FEATURE_NUM":"%s"}\n' "$branch_name" "$feature_number"
else
  printf 'BRANCH_NAME: %s\nFEATURE_NUM: %s\n' "$branch_name" "$feature_number"
fi
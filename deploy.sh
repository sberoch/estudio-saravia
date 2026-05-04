#!/usr/bin/env bash

set -e

PROJECT_NAME=$1

if [ -z "$PROJECT_NAME" ]; then
  echo "Usage: ./bootstrap.sh <project-name>"
  exit 1
fi

# rename folder if current dir name differs
CURRENT_DIR=$(basename "$PWD")
if [ "$CURRENT_DIR" != "$PROJECT_NAME" ]; then
  cd ..
  mv "$CURRENT_DIR" "$PROJECT_NAME"
  cd "$PROJECT_NAME"
fi

# remove git
rm -rf .git/

# init git repo
git init
git add .
git commit -m "initial commit"

# create github repo and push
gh repo create "$PROJECT_NAME" --public --source=. --remote=origin --push

# deploy to vercel
vercel --yes

echo "Done. Repo and deployment created."

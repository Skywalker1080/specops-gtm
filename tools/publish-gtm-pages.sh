#!/bin/sh
# Run from the repository root after committing visualization updates to main.
set -eu
revision=$(git subtree split --prefix=pages/gtm-pipeline main)
git push origin "$revision:refs/heads/gh-pages"

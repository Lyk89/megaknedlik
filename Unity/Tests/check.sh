#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."
temp="$(mktemp -d)"
trap 'rm -rf "$temp"' EXIT
mcs -langversion:7.2 -out:"$temp/Check.exe" Assets/Scripts/{Street,District,Run}.cs Tests/Check.cs
mono "$temp/Check.exe"

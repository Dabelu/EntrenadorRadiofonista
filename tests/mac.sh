#!/bin/bash
# Comprueba el DMG en un Mac: instala la app, revisa la firma y la abre en Apple Silicon e Intel.
set -euo pipefail
cd "$(dirname "$0")/.."
T=$(mktemp -d)
hdiutil attach dist-desktop/EntrenadorRadiofonista-Mac.dmg -nobrowse -readonly -mountpoint "$T/dmg" >/dev/null
test -L "$T/dmg/Applications"
cp -R "$T"/dmg/*.app "$T/"
hdiutil detach "$T/dmg" >/dev/null
APP=$(ls -d "$T"/*.app)
EXE="$APP/Contents/MacOS/$(basename "$APP" .app)"
codesign --verify --deep --strict --verbose=1 "$APP"
echo "arquitecturas: $(lipo -archs "$EXE")"
lipo "$EXE" -verify_arch x86_64 arm64
echo "macOS mínimo: $(defaults read "$APP/Contents/Info" LSMinimumSystemVersion)"
node tests/escritorio.mjs "$EXE" arm64
node tests/escritorio.mjs "$EXE" x86_64

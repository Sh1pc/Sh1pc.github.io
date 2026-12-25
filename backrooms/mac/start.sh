#!/bin/bash
set -e
[ "$(uname)" = Darwin ] || { echo "Это версия только для Mac"; exit 1; }
U="${UGOL_URL:-https://sh1pc.github.io/backrooms/mac}"
A="$HOME/Applications/Из-за угла.app"
T="$(mktemp -d)"
echo "Скачиваю игру"
curl -fsSL "$U/ugol" -o "$T/ugol"
curl -fsSL "$U/ugol.icns" -o "$T/ugol.icns"
echo "4f202dbb42949dbb2529ac0cf42738206f754843d239ebd6744f26a3d27c305d  $T/ugol" | shasum -a 256 -c - >/dev/null
echo "edaaa0985acd417413f6aad18c434250ec73f74433b331825806734d11846aaa  $T/ugol.icns" | shasum -a 256 -c - >/dev/null
mkdir -p "$A/Contents/MacOS" "$A/Contents/Resources"
cat > "$A/Contents/Info.plist" <<'P'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>CFBundleName</key><string>Из-за угла</string>
<key>CFBundleDisplayName</key><string>Из-за угла</string>
<key>CFBundleIdentifier</key><string>io.github.sh1pc.ugol</string>
<key>CFBundleExecutable</key><string>ugol</string>
<key>CFBundleIconFile</key><string>ugol</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleShortVersionString</key><string>1.0</string>
<key>CFBundleVersion</key><string>1</string>
<key>LSMinimumSystemVersion</key><string>12.0</string>
<key>LSUIElement</key><true/>
</dict></plist>
P
cp "$T/ugol.icns" "$A/Contents/Resources/ugol.icns"
cp "$T/ugol" "$A/Contents/MacOS/ugol"
chmod +x "$A/Contents/MacOS/ugol"
codesign --force --sign - "$A" >/dev/null 2>&1 || true
echo "Готово. Игра лежит в папке Программы твоего пользователя: $A"
open "$A"

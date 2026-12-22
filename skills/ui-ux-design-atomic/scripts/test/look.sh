#!/bin/sh
# Proves look.mjs: every defect found on the trap page, none on the clean page. Run from a folder where Playwright is installed.
D=$(cd "$(dirname "$0")" && pwd); O=$(mktemp -d); fail=0
ok() { if [ "$1" = 0 ]; then echo "PASS $2"; else echo "FAIL $2"; fail=1; fi; }
node "$D/../look.mjs" "$D/look-clean.html" --out "$O" --widths 800 --no-states 2>&1 | grep -E "^(Playwright not found|No browser)" && { echo "SKIPPED: nothing was tested. Run it from a folder where Playwright is installed."; exit 2; }
out=$(node "$D/../look.mjs" "$D/look-trap.html" --out "$O" --strict); ok $([ $? = 1 ]; echo $?) "strict exit 1"
for m in 'look-trap-320: page .* wider' 'focus shows nothing on button "No focus ring"' 'Tab never reaches button "Out of reach"' 'not a button or a link: div "Fake button"' 'not a button or a link: div "Quiet fake"' 'at 320px: focus shows nothing on button "Burger"' 'widest: div#wide' 'keyboard trap, Tab stays on button "Trap"'; do
  echo "$out" | grep -q "$m"; ok $? "$m"; done
echo "$out" | grep -q 'shows nothing on button "Good"'; ok $([ $? = 1 ]; echo $?) "default focus ring seen"
out=$(node "$D/../look.mjs" "$D/look-clean.html" --out "$O" --theme both --strict); ok $? "clean page, both themes"
echo "$out" | grep -A20 "^Defects"
[ -f "$O/look-clean-states-dark.png" ] && [ -f "$O/look-clean-390-dark.png" ]; ok $? "dark images written"
node "$D/../look.mjs" "$D/look-clean.html" --out "$O" --section "#absent" >/dev/null 2>&1; ok $([ $? = 2 ]; echo $?) "unknown section exit 2"
printf '<style>body{margin:0;height:100vh;display:flex}main{overflow:auto;flex:1}p{height:3000px}</style><main><p>x</p></main>' > "$O/app.html"
node "$D/../look.mjs" "$O/app.html" --out "$O" --widths 800 --no-states >/dev/null; h=$(node -e 'console.log(require("fs").readFileSync(process.argv[1]).readUInt32BE(20))' "$O/app-800.png"); ok $([ "$h" -gt 2900 ]; echo $?) "inner scroll shot whole ($h px)"
node -e 'require("net").createServer(()=>{}).listen(8931)' & S=$!; sleep 1
node "$D/../look.mjs" http://127.0.0.1:8931/ --out "$O" >/dev/null 2>&1; ok $([ $? = 2 ]; echo $?) "silent server exit 2"; kill $S
echo "images: $O"; exit $fail

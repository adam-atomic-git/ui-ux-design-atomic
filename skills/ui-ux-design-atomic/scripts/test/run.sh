#!/bin/sh
# Proves check.mjs: every rule fires once on the trap page, nothing fires on the clean page.
cd "$(dirname "$0")" || exit 2
S=../check.mjs; fail=0
out=$(node $S trap.html --dash)
for r in zoom-blocked transition-all outline-none gradient-text purple-gradient heavy-heading spaced-caps offset-shadow \
         eyebrow edge-divider click-on-div img-no-alt img-no-size href-hash placeholder-left three-dots sparkle-emoji fr-space fr-quotes long-dash; do
  echo "$out" | grep -q "^$r (1)" && echo "PASS $r" || { echo "FAIL $r"; fail=1; }
done
n=$(echo "$out" | grep -c "^[a-z-]* ([0-9]*)"); [ "$n" = 20 ] && echo "PASS 20 rules, no extra" || { echo "FAIL $n rules fired, want 20"; fail=1; }
out=$(node $S trap.tsx)
for r in click-on-div purple-gradient spaced-caps; do echo "$out" | grep -q "^$r (1)" && echo "PASS tsx $r" || { echo "FAIL tsx $r"; fail=1; }; done
echo "$out" | grep -q "^three-dots\|^fr-" && { echo "FAIL tsx code read as text"; fail=1; } || echo "PASS tsx code not read as text"
node $S clean.html --dash | grep -q "^Nothing found" && echo "PASS clean page" || { echo "FAIL clean page"; node $S clean.html --dash; fail=1; }
node $S trap.html --strict >/dev/null; [ $? = 1 ] && echo "PASS --strict exit 1" || { echo "FAIL --strict"; fail=1; }
out=$(node $S trap.js --fr --dash)
for r in fr-space fr-apostrophe placeholder-left three-dots long-dash; do echo "$out" | grep -q "^$r (1)" && echo "PASS js $r" || { echo "FAIL js $r"; fail=1; }; done
node $S clean.js --fr --dash | grep -q "^Nothing found" && echo "PASS js clean" || { echo "FAIL js clean"; node $S clean.js --fr --dash; fail=1; }
node $S clean.html --strict >/dev/null && echo "PASS clean exit 0" || { echo "FAIL clean exit"; fail=1; }
node $S shop-trap.html --shop | grep -q "^no-sort (1)" && echo "PASS shop no-sort" || { echo "FAIL shop no-sort"; fail=1; }
node $S shop-clean.html --shop | grep -q "^Nothing found" && echo "PASS shop clean" || { echo "FAIL shop clean"; fail=1; }
node $S shop-trap.html | grep -q "^no-sort" && { echo "FAIL shop rule on without --shop"; fail=1; } || echo "PASS shop off by default"
node $S arrow-clean.tsx | grep -q "^Nothing found" && echo "PASS arrow clean" || { echo "FAIL arrow clean"; node $S arrow-clean.tsx; fail=1; }
out=$(node $S arrow-trap.tsx)
for r in click-on-div img-no-size img-no-alt; do echo "$out" | grep -q "^$r (1)" && echo "PASS arrow $r" || { echo "FAIL arrow $r"; fail=1; }; done
node $S zoom-1.5.html | grep -q "^zoom-blocked" && { echo "FAIL maximum-scale=1.5 reported"; fail=1; } || echo "PASS maximum-scale=1.5 allowed"
node $S zoom-1.html | grep -q "^zoom-blocked (1)" && echo "PASS maximum-scale=1 blocked" || { echo "FAIL maximum-scale=1"; fail=1; }
node $S outline-clean.css --strict >/dev/null && echo "PASS fractional outlines" || { echo "FAIL fractional outlines"; fail=1; }
node $S outline-trap.css | grep -q "^outline-none (4)" && echo "PASS zero outlines" || { echo "FAIL zero outlines"; fail=1; }
for file in outline-inline.html outline-inline.jsx; do
  node $S "$file" | grep -q "^outline-none (1)" && echo "PASS $file" || { echo "FAIL $file"; fail=1; }
done
node $S transition-all-clean.css --strict >/dev/null && echo "PASS transition-all clean" || { echo "FAIL transition-all clean"; fail=1; }
node $S transition-all-trap.css | grep -q "^transition-all (3)" && echo "PASS transition-all trap" || { echo "FAIL transition-all trap"; fail=1; }
exit $fail

#!/bin/sh
# Proves photos.mjs, offline: only free licenses and usable sizes kept, credit given, refusals told apart from "nothing found".
D=$(cd "$(dirname "$0")" && pwd); O=$(mktemp -d); fail=0
ok() { if [ "$1" = 0 ]; then echo "PASS $2"; else echo "FAIL $2"; fail=1; fi; }
run() { node --import "$D/photos-stub.mjs" "$D/../photos.mjs" "$@" 2>&1; }
out=$(run "clay hands" --out "$O"); ok $? "search exit 0"
echo "$out" | grep -q '"clay hands": 2 photos'; ok $? "2 kept of 7"
echo "$out" | grep -q "Free one" && echo "$out" | grep -q "Public"; ok $? "the right two"
out=$(run --get 1,2 --out "$O" --to "$O/img"); ok $? "download exit 0"
echo "$out" | grep -q 'credit to show: "Free one", Ann & Co, CC BY 4.0'; ok $? "credit line"
echo "$out" | grep -q "no credit needed"; ok $? "public domain, no credit"
[ -f "$O/img/free-one-1.png" ]; ok $? "file written"
run --get 9 --out "$O" --to "$O/img" >/dev/null; ok $([ $? = 1 ]; echo $?) "unknown number exit 1"
out=$(MODE=busy run "clay hands" --out "$O/b"); ok $([ $? = 1 ]; echo $?) "refused exit 1"
echo "$out" | grep -q "refused or were busy"; ok $? "refusal said plainly"
out=$(MODE=category run "clay hands" --out "$O/c"); ok $? "file search busy, category search used"
echo "$out" | grep -q '"clay hands": 2 photos'; ok $? "same two kept"
out=$(MODE=star run "cat" --out "$O/d"); ok $? "starred search exit 0"
echo "$out" | grep -q "★ Public"; ok $? "photographers' list gets a star"
echo "$out" | grep "Free one" | grep -qv "★"; ok $? "no star without a reason"
echo "$out" | grep -q "Two cats asleep" && ! echo "$out" | grep -q "intricate"; ok $? "whole words only (cat, not intricate)"
echo "$out" | grep -q "CONTACT LEAK"; ok $([ $? = 1 ]; echo $?) "contact page sent to Wikimedia only"
MODE=star run "cat" --out "$O/e" >/dev/null; run --get 1 2 --out "$O/e" --to "$O/f" >/dev/null; ok $? "numbers split by spaces"
[ "$(ls "$O/f" | wc -l | tr -d ' ')" = 2 ]; ok $? "both files written"
exit $fail

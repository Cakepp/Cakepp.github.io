#!/usr/bin/env bash
# Build game/index.html from the pieces in game/src/.
# Run from anywhere:  bash game/src/rebuild.sh [output.html]
# Optional: QA_OUT=/path/test.html also writes a copy with window.__E (eval hook) for testing.
set -euo pipefail
SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT="${1:-$SRC/../index.html}"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
cd "$SRC"
python3 mkui.py
{ cat p1.html; echo "<script>"; cat p0.js p2.js p3.js p4a.js p4b.js p4c.js p4d.js p4e.js p4f.js p4g.js p4h.js p4i.js p4j.js p4k.js p4l.js p4m.js p4n.js p4o.js p4p.js p4q.js p4r.js p4s.js p4t.js p4u.js p4v.js p4w.js p7art.js p7a.js p4pq.js p4cd.js p4z.js p4x.js p4sp.js p4tut.js p4end.js p4daily.js p4hard.js p7arc.js p4story.js p7b91.js p4story2.js p4b2.js p4t2.js p5a.js p5b.js p4y.js p4kit.js p4tr.js p4pal2.js p4rar.js p4trait.js p4wr2.js p4rt.js p4mast.js p4mob2.js p4trial.js p4sum.js p4j6.js p4ui.js p4bag.js p7realm.js p7rmob.js p4realm.js p4bal.js p4wr3.js p4fash.js p4tarot.js p4kite.js p4sp2.js p4skicon.js p4ctl.js p4trick.js p4spear.js p4gun.js p4monk.js p4elem.js p4sum2.js p4palx.js p4rar7.js p4bwart.js p4wool.js p4bw.js; sed '$d' p5c.js; cat p6audio.js; echo "}"; echo "</script></body></html>"; } > "$TMP/index.html"
sed -n '/<script>/,/<\/script>/p' "$TMP/index.html" | sed '1d;$d' > "$TMP/all.js"
node --check "$TMP/all.js"
mv "$TMP/index.html" "$OUT"
echo "built $OUT"
if [ -n "${QA_OUT:-}" ]; then
python3 - "$OUT" "$QA_OUT" <<'PY'
import sys
t=open(sys.argv[1]).read()
k=t.rindex("addEventListener('beforeunload'");k2=t.index('\n}\n</script>',k)
open(sys.argv[2],'w').write(t[:k2]+"\nwindow.__E=s=>eval(s);"+t[k2:])
print('qa build', sys.argv[2])
PY
fi

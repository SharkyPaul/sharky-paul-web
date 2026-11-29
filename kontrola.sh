#!/usr/bin/env bash
# Kontrola kostry Sharky Paul. Spustit na začátku každé relace:  bash kontrola.sh
# Vrací 0, pokud všechny kontroly prošly; jinak 1 a seznam chyb.

REPO="${REPO:-/home/claude/sharky-paul-web}"
SKILLS_ROOT="${SKILLS_ROOT:-/root/.claude/skills}"
FAILS=0
ok()   { echo "  OK    $1"; }
fail() { echo "  CHYBA $1"; FAILS=$((FAILS+1)); }

echo "== 1. Předávací a kontrolní soubory v repu =="
for f in PRAVIDLA-SHARKY.md PREDAVACI-ZPRAVA.md ZALOHA-KONVERZACE.md KOSTRA-SKILLU.md OVERENI-TVRZENI.md CLAUDE.md; do
  [ -f "$REPO/$f" ] && ok "$f" || fail "chybí $f"
done

echo "== 2. CLAUDE.md jen s ukazatelem a správná věta o Payhipu =="
if [ -f "$REPO/CLAUDE.md" ]; then
  if grep -q "sharkypaul.com/egypt a bio" "$REPO/CLAUDE.md" "$REPO/PRAVIDLA-SHARKY.md" "$REPO/PREDAVACI-ZPRAVA.md" 2>/dev/null; then
    fail "nalezena špatná věta 'sharkypaul.com/egypt a bio'"
  else
    ok "žádná špatná věta o Payhipu"
  fi
  bytes=$(wc -c < "$REPO/CLAUDE.md")
  [ "$bytes" -lt 300 ] && ok "CLAUDE.md je stručný ($bytes B)" || fail "CLAUDE.md má $bytes B, očekává se jen ukazatel"
fi
grep -q "Odkaz z Payhipu se doplní na sharkypaul.com/egypt a do biografie." "$REPO/PREDAVACI-ZPRAVA.md" 2>/dev/null \
  && ok "PREDAVACI-ZPRAVA: správná věta o Payhipu" || fail "PREDAVACI-ZPRAVA: chybí správná věta o Payhipu"

echo "== 3. Skilly Sharky Paul existují a mají frontmatter =="
SKILLS="volba-modelu-podle-ulohy sharky-paul-reach sharky-paul-socialni-kalendar sharky-paul-tiktok-review rozbor-stylu-videa video-making sharky-paul-strizna sharky-paul-recyklace sharky-paul-music sharky-paul-merch sharky-paul-outreach sharky-paul-overovac"
for s in $SKILLS; do
  f=$(find "$SKILLS_ROOT" -path "*/$s/SKILL.md" -not -path '*/.trash/*' 2>/dev/null | head -1)
  if [ -z "$f" ]; then fail "chybí skill $s"; continue; fi
  head -1 "$f" | grep -q '^---' && ok "$s" || fail "$s nemá frontmatter"
done

echo "== 4. Cesty z skillů existují v repu =="
for s in sharky-paul-reach sharky-paul-recyklace sharky-paul-strizna sharky-paul-outreach sharky-paul-overovac; do
  f=$(find "$SKILLS_ROOT" -path "*/$s/SKILL.md" -not -path '*/.trash/*' 2>/dev/null | head -1)
  [ -z "$f" ] && continue
  grep -oE '(content|public|app)/[A-Za-z0-9_./-]*[A-Za-z0-9_]' "$f" | sed 's/\.$//' | sort -u | while read p; do
    [ -e "$REPO/$p" ] && echo "  OK    $s -> $p" || echo "  CHYBA $s -> $p (chybí)"
  done
done | tee /tmp/cesty.txt
if grep -q "CHYBA" /tmp/cesty.txt; then FAILS=$((FAILS+1)); fi

echo "== 5. Git stav repa =="
if git -C "$REPO" rev-parse --git-dir >/dev/null 2>&1; then
  echo "  poslední commit: $(git -C "$REPO" log -1 --format='%ad %h %s' --date=short)"
  n=$(git -C "$REPO" status --porcelain | wc -l)
  echo "  nezacommitované změny: $n"
else
  echo "  repo není git (kontrola přeskočena)"
fi

echo
if [ "$FAILS" -eq 0 ]; then echo "VÝSLEDEK: PROŠLO"; exit 0; else echo "VÝSLEDEK: $FAILS CHYB"; exit 1; fi

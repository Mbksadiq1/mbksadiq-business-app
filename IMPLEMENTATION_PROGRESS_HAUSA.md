# MBKSADIQ V8.21 — Rahoton ci gaban aikin

## Abin da aka aiwatar a wannan mataki
- An ƙara izinin aiki (action-level permissions) ga local staff accounts, ban da izinin shafuka da aka riga aka samu.
- Admin na iya zaɓar izini daban-daban ga kowane ma'aikaci: yin sayarwa, mayar da kaya, gyaran kaya/sake cika kaya, POS, expenses, reports, financial totals/profit, da daily closing.
- An haɗa kariyar submit-event a matakin form domin hana ma'aikaci yin wasu ayyukan idan ba a ba shi izini ba.
- `finance.view` yana iya buɗe bayanan da aka yi wa alamar `.sensitive`; sauran bayanan sirri kamar cost input da owner-only controls suna nan a ɓoye.
- An ƙara kariyar cewa staff ba zai iya yin cikakken backup ko restore ba. Wannan zai ci gaba da zama Admin-only har sai an kammala staff-scoped encrypted backup.
- An gyara tsofaffin staff accounts ta hanyar fallback permissions daga shafukan da aka ba su, domin compatibility.

## Gwaje-gwajen da aka yi
- JavaScript script blocks guda biyu sun wuce `node --check`.
- `manifest.webmanifest` da `vercel.json` sun wuce JSON parse.
- Ba a tabbatar da browser end-to-end ba; gwajin Chromium ya tsaya saboda timeout.

## Abubuwan da ba a gama ba
- Babban database har yanzu yana amfani da localStorage; SQLite native storage ba a haɗa shi ba.
- Ba a gina Android APK ko Windows installer ba.
- Ba a kammala encrypted staff-scoped backup, restore merge, ko offline multi-device sync ba.
- Local PIN staff accounts ba su zama production-grade authentication ba. Kada a yi amfani da wannan build a matsayin cikakken tsaron bayanai na kasuwanci tukuna.

## Shawarar mataki na gaba
1. Gina storage abstraction da migration daga localStorage zuwa SQLite a native Android/Windows wrappers.
2. Kammala staff-scoped backup/export da merge bisa unique transaction IDs.
3. Kammala sync queue da conflict detection.
4. Yi end-to-end tests kafin deployment.

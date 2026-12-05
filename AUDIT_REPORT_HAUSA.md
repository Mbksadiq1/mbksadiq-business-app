# Rahoton duba V8.20

## An tabbatar
- ZIP na asali yana buɗewa ba tare da kuskuren archive ba.
- `manifest.webmanifest` da `vercel.json` sun wuce JSON parse.
- An gano cewa app ɗin yana adana manyan bayanan kasuwanci a `localStorage`; babu IndexedDB/SQLite a wannan build.
- Service worker yana cache app shell ne kawai; baya cache bayanan Supabase.
- Staff accounts na local device suna adana PIN a cikin data object; wannan ba ya kai matsayin tsaron production.
- Staff permission a wannan build ya fi zama page-level; ba cikakken action-level authorization ba ne.
- Backup/Restore na yanzu JSON ne, kuma restore yana maye gurbin local database bayan confirmation. Ba a da staff-scoped encrypted export/merge a wannan build.

## Gyaran da aka yi a working copy
An gyara `</script>` da ke cikin HTML template na receipt domin kada HTML parser ya yanke babban JavaScript block da wuri. Bayan gyaran, an fitar da script blocks biyu aka gwada su da `node --check`; duka sun wuce.

## Ba a gwada ba
- Ba a yi browser end-to-end test ba.
- Ba a yi test na offline launch a Android/Windows ba.
- Ba a yi test na sync, backup restore a tsakanin na'urori, ko staff security ba.
- Ba a gina APK ko Windows installer ba.

Wannan working copy ce ta aikin gyara, ba release da aka tabbatar ba.

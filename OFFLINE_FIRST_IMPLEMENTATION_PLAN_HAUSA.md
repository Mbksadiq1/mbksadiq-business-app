# MBKSADIQ — Tsarin Gina Offline-first (Aiki yana gudana)

## Manufa
MBKSADIQ zai yi aiki a Android da Windows ba tare da internet ba. Idan internet ya samu, mai amfani zai iya kunna sync. Backup/Restore ta file zai yi aiki tsakanin na'urori, tare da izinin Admin da ke sarrafa damar kowane ma'aikaci.

## Tsarin fasaha da ake nufi
1. **Shared business logic/UI:** a ci gaba da amfani da HTML/JavaScript na yanzu a matsayin tushen UI, amma a raba shi zuwa modules masu sauƙin gwadawa.
2. **Local database:** a ƙaura daga `localStorage` zuwa SQLite a matsayin babban tushen bayanai a Android da Windows. `localStorage` zai riƙe saitunan UI kaɗai, ba manyan bayanan kasuwanci ba.
3. **Android:** native APK wrapper tare da SQLite adapter da damar karɓar/ fitar da backup files.
4. **Windows:** desktop wrapper da SQLite adapter; dole ne a tabbatar da ainihin sigar Windows kafin zaɓar runtime mai dacewa.
5. **Sync:** transaction IDs na musamman, sync queue, server revision, conflict detection da idempotency. Ba za a tura cikakken owner snapshot ga staff ba.
6. **Backup:** cikakken Admin backup da staff-scoped export dabam; encryption da password; metadata, app version da checksum.
7. **Restore:** preview, validation, pre-restore backup, sannan zaɓin restore ko merge. Ba za a yi merge ta hanyar haɗa adadi kawai ba; sales/purchases za su yi amfani da unique transaction IDs domin hana ninkawa.
8. **Permissions:** izini bisa aiki (ba shafi kaɗai ba), misali `sales.create`, `sales.view_own`, `inventory.view`, `inventory.edit`, `reports.view`, `finance.view`, `backup.export`, `backup.restore`, `staff.manage`. A duba izini a UI da cikin kowane aikin da ke canza bayanai.

## Muhimman ƙa'idodin tsaro
- Staff ba zai sami admin privileges ta hanyar restore ba.
- PIN/password ba za a adana su a fili ba; a yi salted password hashing.
- Backup mai staff scope zai ƙunshi bayanan da aka ba shi izini kawai, kuma restore ɗinsa ba zai taɓa owner-only data ba.
- Cloud sync ba zai zama dole domin sayarwa, POS ko inventory su yi aiki ba.
- Idan na'urori biyu sun yi aiki offline, sync zai gano rikici; ba zai yi shiru ya overwrite wani sabon bayanin ba.

## Abubuwan da ba a gama ba tukuna
- SQLite migration da data migration daga localStorage.
- Cikakken action-level permissions da gwajinsu.
- Encrypted, role-scoped backup/restore da merge.
- Android APK build/signing.
- Windows installer da tabbatar da compatibility da Windows version.
- Real online/offline sync da gwajin conflict resolution.

**Kada a ɗauki wannan audit copy a matsayin release ko a deploy shi domin ya cika duk waɗannan buƙatu.**

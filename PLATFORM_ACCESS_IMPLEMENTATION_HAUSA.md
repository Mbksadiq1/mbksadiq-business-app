# MBKSADIQ — Platform Access, Approval da Licence

## Abubuwan da aka ƙara a wannan mataki
- Teburin `platform_business_accounts`: bayanan rajistar kasuwanci, owner ID, business type, contact details, account status da operating mode.
- Teburin `platform_access_requests`: buƙatar sabon account, canza Online/Offline/Both, ko neman sake buɗe account.
- Teburin `platform_account_audit`: tarihin amincewa, ƙin amincewa, dakatarwa, termination da sake buɗewa.
- Teburin sirri `private.platform_admins`: jerin Super Admin da aka ba izini da hannu.
- RLS a dukkan sabbin tebura. Mai kasuwanci zai iya ganin nasa account da requests kawai; Super Admin zai iya ganin metadata na duk businesses.
- `platform_is_admin()` RPC yana tabbatar da Super Admin daga jerin `private.platform_admins`.
- An ƙara UI a Cloud/Online page domin business registration, account status, mode-change requests, reactivation requests da Super Admin account management.
- An sanya shingen amincewa kafin ƙirƙirar sabon cloud organization. Offline-only account ba zai iya ƙirƙirar cloud org ba har sai an amince da canjin mode.

## Muhimmin matakin kunna Super Admin
A lokacin wannan migration babu ko da user guda a `auth.users` na wannan Supabase project. Saboda haka ba a ƙirƙiri Super Admin ba tukuna. Wannan kariya ce: ba za a ɗauka cewa wanda ya fara rajista shi ne mai platform ba.

1. Mai platform ya fara ƙirƙirar account daga MBKSADIQ Cloud sign-in page da email ɗinsa na admin.
2. A Supabase Dashboard > Authentication > Users, a kwafi User UID ɗin account ɗin.
3. A gudanar da SQL mai zuwa a SQL Editor, a maye gurbin UUID da ainihin UID:

```sql
insert into private.platform_admins (user_id, active)
values ('PASTE-ADMIN-USER-UUID-HERE'::uuid, true)
on conflict (user_id) do update set active = true;
```

4. Admin ya fita ya sake shiga MBKSADIQ; Super Admin panel zai bayyana.

## Abubuwan da ba za a yi iƙirarin an gama ba tukuna
- A halin yanzu app ɗin V8.21 yana amfani da `localStorage`; ba a ƙaura zuwa SQLite ba.
- PWA service worker yana cache shell ne; ba cikakken offline database/sync engine ba ne.
- Suspend/terminate zai iya hana online/cloud access bayan an haɗa server enforcement gaba ɗaya; ba zai iya kashe na'urar da ta riga ta kasance offline nan take ba. Offline revocation yana buƙatar lease expiry/check-in policy.
- Ba a gama automatic multi-device sync, conflict resolution, encrypted role-scoped backup/restore, Android APK ko Windows installer ba.
- Ba a gwada cikakken registration-to-approval-to-cloud business workflow da ainihin end-user account ba.

**Kada a ɗauki wannan build a matsayin production release tukuna.**

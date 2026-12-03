# ZAMURAI WIPEOUT — v0.1.0

Independent mobile-first browser game for three friends. No TEETER or Pool Position dependencies. Working title; check trademark availability before a commercial release.

## Play locally
Open `index.html` in a JavaScript-enabled browser, choose **Practice with bots**, a name and a character. A static HTTPS web server is recommended for mobile. Offline practice requires no CDN, accounts, Firebase or network. Two computer opponents are not real multiplayer.

- Left thumb: walk in any direction. Right thumb: upper button jumps, middle press attacks, lower button held ducks. Releasing is neutral. On desktop: WASD/arrows, Space, X, Shift/C.
- Five lives; only padded obstacles remove life. Attack knocks the opponent off balance, does not remove life directly, and has a one-second cooldown. The arena edge is solid for v0.1.0 (design choice).
- 60 seconds or last survivor, ties share rank (including triple first place). Padded bars start with 12 seconds per revolution and accelerate toward 8. Upper pink arm requires ducking; lower turquoise arm requires jumping.
- All three characters share mechanics: Samurai (foam sword), Gymnast (kick), Granny (handbag). The renderer uses lightweight Canvas 2D with an orthographic 3D-like projection, not WebGL meshes. Generated vector artwork and synthesized sounds, no asset licences.

## GitHub Pages deployment
Create a separate `zamurai-wipeout` repository. For free public GitHub Pages, the repository source is public; do not include sensitive data. Upload the contents of this folder to the default branch (`main`), then Settings → Pages → Build and deployment → Deploy from a branch → main / root → Save. Pages provides the HTTPS link. The game itself can be opened before configuring Firebase; only Practice will work then.

## Activate real multiplayer (required)
1. Create your own Firebase project, e.g. `zamurai-wipeout`, in https://console.firebase.google.com/. Choose Spark/no billing if suitable; do not enable paid services unnecessarily. Create a Web App and Realtime Database (Europe region if available), initially in locked mode.
2. Authentication → Sign-in method → enable Anonymous. Add the published GitHub Pages hostname to Authorized domains if required.
3. Realtime Database → Rules → replace with the contents of `database.rules.json`, then Publish. These are starter rules for trusted friends: authenticated readers need a high-entropy invite code; listing rooms is forbidden; each participant writes only own input/presence; the host writes state. Test with the Firebase emulator or a dedicated project before any public release. The host can manipulate state; this is not a competitive anti-cheat server. The database is not yet provisioned or verified. Do not use open/test-mode rules.
4. Copy the project's Web config into `firebase-config.js` as `window.ZAMURAI_FIREBASE = {apiKey: '...', authDomain: '...', databaseURL: '...', projectId: '...', appId: '...'};` (include the exact values returned by your console). This web config is designed for use in client code; never add service-account keys or admin secrets.
5. Open Pages on three separate devices/browser sessions. Host selects Play → nickname/character → Create room → Invite Friends. Other players open the shared link and join. First match starts when 3 players are connected. Retry uses a new synchronized countdown and resets all health. Guests see Waiting for host. Host departure can elect a connected member; subsequent matches can be played with the two remaining players. A connection loss is treated as departure; automatic resume/reconnection is not supported in this initial version. Closed room records are retained; add cleanup before wider release.

## Testing
`node test-core.js` runs the deterministic gameplay tests. `index.html` embeds the core for standalone practice; keep the two copies synchronized if editing (see `build-core.py`). Browser smoke tests use a mobile-size Chromium context with HTML loaded directly into the browser because the environment blocks URL navigation; Safari and real Firebase traffic are not tested here. Browser smoke test exercises the UI, movement/actions, forced tied result and Retry. Full 60s simulation is covered in the core test.

## Status
Local practice implemented and tested. Firebase integration code and starter security rules prepared, but live three-device multiplayer, latency, rules and host failover must be tested with a configured Firebase project. No GitHub repository was created by this build; no existing projects were modified.
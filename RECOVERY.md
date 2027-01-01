# Local recovery build for 0.195

Run `npm run build` in the demo checkout, then `npm start`. Stop with Ctrl+C.

- [Studio](http://kireji.app.localhost:38453/)
- [River Road](http://river-road.ejaugust.com.localhost:38453/)

Use Chrome with WebGPU for River Road. The server binds to IPv4 loopback. Use this separate port for recovery because encoded URLs depend on the exact component tree. Rebuild and restart after source changes.

## Inputs

This path needs Node, Git, tar, the local npm link to ../kireji, and ../kireji-studio as the first configured module. Both Git checkouts must have the pinned revisions available. The generated build/recovery/0.195.js runs standalone with Node.

The recovery builder in kireji/recover.cjs extracts kireji 337b403 and demo 9a7a5f5 to a temporary directory. It uses their compiler, controllers, navigation, desktop, editor and applications. It applies these selected changes before packing.

- Demo supplies version and host settings, River Road's glTF and its referenced resources, initial camera and position, camera settings, soundtrack and play/pause hooks.
- Kireji supplies the level loader, instancing shader, render pass setup, camera buffer, movement input and settings. The builder adapts those to the old manifest and controller APIs.
- Studio supplies its title, description and tab factor cardinality functions. The adapter in kireji/recovery uses the newer a-mix build and metaspace lookup to compute tab offsets and sizes. Slot payloads retain the 0.22 cardinality of one to keep saved URLs compatible. The 0.22 controllers still handle ordering, preview changes, state propagation and tab rendering.
- Studio recovery templates add the domain header, grouped inspector, image navigation, download link, JSON highlighting and compact large document rendering. The live state, inheritance and state-space sections remain in place.

Other working-tree changes, including the full Studio controller hierarchy, newer issue tracker content and unrelated demo edits, are outside this build. The 0.24 CLI still builds the experimental version independently. No source is read from mphf.

## Checks

The build boots the generated module, checks the initial camera and ground coordinates, opens river.png via Studio's encoded tab state and checks HTML responses for all configured hosts before copying the artifact. These checks cover server rendering. For browser verification, open Studio and inspect the editor, then open River Road, click Campaign, walk with W and pause with Escape.

Keep the original staged revisions and the separate Studio source until migrations have been verified. The temporary extracted files are discarded after each build.

## Regression checks

From demo run `node --test recovery.test.cjs` after rebuilding. From kireji run `node --test mix.test.js modules.test.js`. The mix tests exercise the framework part bodies separately from Studio. They cover disabled factors, hidden planes, shrinking and repeated bit depths. The demo tests exercise encoded tab selections and rendered content through the recovered app.

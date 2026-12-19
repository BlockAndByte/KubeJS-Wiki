---
title: "Choose where to handle a detector signal"
topic_id: core.server.detector-sides
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.detector-sides.example1
  - core.server.detector-sides.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/detector-sides.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => event.create('signal_detector', 'detector'))
```

`kubejs/server_scripts/detector-sides.js`

```javascript
// Choose where to handle a detector signal.
let changed = 0,
	on = 0,
	off = 0,
	before = 0,
	after = 0
// Pass the event filter and callback.
BlockEvents.detectorChanged('signal', event => changed++)
// Pass the event filter and callback.
BlockEvents.detectorPowered('signal', event => on++)
// Pass the event filter and callback.
BlockEvents.detectorUnpowered('signal', event => off++)
```

## What it does

The client observed the detector’s powered state turn on and off. Only the server received two change callbacks, one powered callback and one unpowered callback.

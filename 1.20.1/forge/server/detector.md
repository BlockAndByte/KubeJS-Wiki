---
title: "Read detector transitions"
topic_id: core.server.detector
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.detector.example1
  - core.server.detector.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/detector.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => {
	// Pass the entry ID and builder type.
	event.create('gate_detector', 'detector')
})
```

`kubejs/server_scripts/detector.js`

```javascript
// Pass the event filter and callback.
BlockEvents.detectorChanged('gate', event =>
	console.info('CORE1201 change ' + event.detectorId + '/' + event.powered + ' END')
)
// Pass the event filter and callback.
BlockEvents.detectorPowered('gate', event =>
	console.info('CORE1201 on ' + event.powered + ' END')
)
// Pass the event filter and callback.
BlockEvents.detectorUnpowered('gate', event =>
	console.info('CORE1201 off ' + event.powered + ' END')
)
```

## What it does

Register a block with `event.create('gate_detector', 'detector')` in the startup block registry. Listen for `'gate'` in server scripts. The suffix is stripped from the detector ID. A detector event created with power on retained its detector ID, block position and level.

Placing stone alongside the detector caused no transition. A redstone block triggered `detectorChanged` and `detectorPowered` with `event.powered` true. Removing it triggered `detectorChanged` and `detectorUnpowered` with false.

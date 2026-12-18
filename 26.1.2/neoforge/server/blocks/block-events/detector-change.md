---
title: Track detector power changes
topic_id: core.server.detector-change
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.server.detector-change.example
section: Server scripts
related:
  - core.server.random-block-tick
  - core.server.log-placement
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Handle BlockEvents.detectorChanged with the callback below.
// ID, signal handler.
BlockEvents.detectorChanged('audit_detector', event => {
	console.info(
		'detectorChanged ' +
			event.detectorId +
			' powered=' +
			event.powered +
			' block=' +
			event.block.id
	)
})
```

## What it does

Logs both the rising and falling edges. The test printed `true` when a redstone block was placed next to the detector and `false` when it was removed.

## Startup script

Save this once in [`kubejs/startup_scripts/`](../../../startup/index.md) and restart Minecraft. All three detector examples use this same registration. Place the detector and change the redstone signal next to it.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register audit_detector with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('audit_detector', 'detector').detectorId('audit_detector')
})
```

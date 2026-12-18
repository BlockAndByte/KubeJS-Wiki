---
title: Detect power switching off
topic_id: core.server.detector-off
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.server.detector-off.example
section: Server scripts
related:
  - core.server.change-drops
  - core.server.pick-block
  - core.server.detector-on
  - core.server.sand-stop
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle BlockEvents.detectorUnpowered with the callback below.
BlockEvents.detectorUnpowered('audit_detector', event => {
	console.info('detectorUnpowered ' + event.detectorId + ' switched off')
})
```

## What it does

Logs the detector ID when it loses power.

## Startup script

Save this once in [`kubejs/startup_scripts/`](../startup/index.md) and restart Minecraft. All three detector examples use this same registration. Place the detector and change the redstone signal next to it.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register audit_detector with the settings below.
	event.create('audit_detector', 'detector').detectorId('audit_detector')
})
```

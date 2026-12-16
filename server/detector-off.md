---
layout: wiki
title: "Detect power switching off"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle BlockEvents.detectorUnpowered with the callback below.
BlockEvents.detectorUnpowered('audit_detector', event => {
	console.info('detectorUnpowered ' + event.getDetectorId() + ' switched off')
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

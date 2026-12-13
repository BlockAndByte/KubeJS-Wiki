---
layout: wiki
title: "Track detector power changes"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
BlockEvents.detectorChanged('audit_detector', event => {
  console.info('detectorChanged ' + event.getDetectorId() + ' powered=' + event.isPowered() + ' block=' + event.getBlock().id)
})
```

## What it does

Logs both the rising and falling edges. The test printed `true` when a redstone block was placed next to the detector and `false` when it was removed.

## Startup script

Save this once in [`kubejs/startup_scripts/`](../startup/index.md) and restart Minecraft. All three detector examples use this same registration. Place the detector and change the redstone signal next to it.

```javascript
StartupEvents.registry('block', event => {
  event.create('audit_detector', 'detector').detectorId('audit_detector')
})
```

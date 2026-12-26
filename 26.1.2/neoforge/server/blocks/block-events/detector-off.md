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

**Folder** [`kubejs/server_scripts/`](../../index.md)

First save the [startup script](#startup-script) below. Save the listener in the server scripts folder and restart Minecraft.

## Syntax

`BlockEvents.detectorUnpowered(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'audit_detector'` | Detector name that must match the registered block. |
| `callback` | `event => { … }` | Runs when `BlockEvents.detectorUnpowered` fires. |

`event.create(id, type).detectorId(detectorId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'audit_detector'` | The registry name for the new entry. |
| `type` | `'detector'` | Selects the builder type. |
| `detectorId` | `'audit_detector'` | Name shared with the detector event listener. |

The example reads `event.detectorId` from the callback parameter.

## Examples

### Server listener

```javascript
// Handle BlockEvents.detectorUnpowered with the callback below.
// ID, signal handler.
BlockEvents.detectorUnpowered('audit_detector', event => {
	console.info('detectorUnpowered ' + event.detectorId + ' switched off')
})
```

## What it does

Logs the detector ID when it loses power.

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

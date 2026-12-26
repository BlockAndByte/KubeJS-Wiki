---
title: Detect power switching on
topic_id: core.server.detector-on
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.server.detector-on.example
section: Server scripts
related:
  - core.server.pick-block
  - core.server.detector-off
  - core.server.sand-stop
  - core.server.sand-start
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

First save the [startup script](#startup-script) below. Save the listener in the server scripts folder and restart Minecraft.

## Syntax

`BlockEvents.detectorPowered(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'audit_detector'` | Detector name that must match the registered block. |
| `callback` | `event => { … }` | Runs when `BlockEvents.detectorPowered` fires. |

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
// Handle BlockEvents.detectorPowered with the callback below.
// ID, signal handler.
BlockEvents.detectorPowered('audit_detector', event => {
	console.info('detectorPowered ' + event.detectorId + ' switched on')
})
```

## What it does

Logs the detector ID when it gains power.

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

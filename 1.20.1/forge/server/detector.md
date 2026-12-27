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

`kubejs/startup_scripts/detector.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'gate_detector'` | The registry name for the new entry. |
| `type` | `'detector'` | Selects the builder type. |

`BlockEvents.detectorChanged(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'gate'` | Detector name that must match the registered block. |
| `callback` | `event => { … }` | Runs when `BlockEvents.detectorChanged` fires. |

The example reads `event.detectorId` from the callback parameter.

## Examples

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	// The first argument names the entry. The second selects its builder.
	event.create('gate_detector', 'detector')
})
```

`kubejs/server_scripts/detector.js`

```javascript
// The first argument selects the detector ID. The function handles matching events.
BlockEvents.detectorChanged('gate', event =>
	console.info('change ' + event.detectorId + '/' + event.powered)
)
// The first argument selects the detector ID. The function handles matching events.
BlockEvents.detectorPowered('gate', event =>
	console.info('on ' + event.powered)
)
// The first argument selects the detector ID. The function handles matching events.
BlockEvents.detectorUnpowered('gate', event =>
	console.info('off ' + event.powered)
)
```

### Example with optional settings

Replace `event.create('gate_detector', 'detector')` with the following expression. Keep the rest of the chain in place.

`event.create('gate_detector', 'detector').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

Register a block with `event.create('gate_detector', 'detector')` in the startup block registry. Listen for `'gate'` in server scripts. The suffix is stripped from the detector ID. A detector event created with power on retained its detector ID, block position and level.

Placing stone alongside the detector caused no transition. A redstone block triggered `detectorChanged` and `detectorPowered` with `event.powered` true. Removing it triggered `detectorChanged` and `detectorUnpowered` with false.

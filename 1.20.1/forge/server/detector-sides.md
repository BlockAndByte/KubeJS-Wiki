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

The counters stay in memory. The excerpt does not print or reproduce the separate client measurements.

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'signal_detector'` | The registry name for the new entry. |
| `type` | `'detector'` | Selects the builder type. |

`BlockEvents.detectorChanged(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'signal'` | Detector name that must match the registered block. |
| `callback` | `event => { … }` | Runs when `BlockEvents.detectorChanged` fires. |

## Examples

```javascript
// The ID selects the registry. The function adds entries to it.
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
// The first argument selects the detector ID. The function handles matching events.
BlockEvents.detectorChanged('signal', event => changed++)
// The first argument selects the detector ID. The function handles matching events.
BlockEvents.detectorPowered('signal', event => on++)
// The first argument selects the detector ID. The function handles matching events.
BlockEvents.detectorUnpowered('signal', event => off++)
```

### Example with optional settings

Replace `event.create('signal_detector', 'detector')` with the following expression. Keep the rest of the chain in place.

`event.create('signal_detector', 'detector').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

The client observed the detector’s powered state turn on and off. Only the server received two change callbacks, one powered callback and one unpowered callback.

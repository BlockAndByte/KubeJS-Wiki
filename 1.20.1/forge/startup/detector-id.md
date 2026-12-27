---
title: "Choose a detector event ID"
topic_id: core.startup.detector-id
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.detector-id.example1
---

Save this in `kubejs/startup_scripts/detector-id.js`. Restart the server.

## Syntax

`event.create(id, type).detectorId(detectorId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'bell_detector'` | The registry name for the new entry. |
| `type` | `'detector'` | Selects the builder type. |
| `detectorId` | `'alarm'` | Name shared with the detector event listener. |

## Example

```javascript
// Register a block through the block registry.
StartupEvents.registry('block',event=>{
	// Supply the block ID and detector type, then choose alarm as its event ID.
	event.create('bell_detector','detector').detectorId('alarm')
})
```

### Example with optional settings

Replace `event.create('bell_detector','detector')` with the following expression. Keep the rest of the chain in place.

`event.create('bell_detector','detector').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

The bell detector sent its powered and unpowered transitions to the alarm listener. The bell listener received neither event. The detector builder generated a blockstate and an item model under its own ID.

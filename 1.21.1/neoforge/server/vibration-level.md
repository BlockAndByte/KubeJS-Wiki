---
title: "Set a vibration frequency"
topic_id: core.server.vibration-level
kind: guide
folders:
  - server_scripts
examples:
  - core.server.vibration-level.example1
---

Save this in `kubejs/server_scripts/vibration-level.js`. Restart Minecraft and open a world.

## Syntax

`event.setVibrationFrequency(gameEvent, frequency)`

The surrounding `ServerEvents.generateData` callback runs at `'after_mods'`, after mods supply their data maps.

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `gameEvent` | `'minecraft:step'` | Event that produces a vibration. |
| `frequency` | `5` | Frequency assigned in the map. |

## Example

```javascript
// Apply the data change after mods load their entries.
ServerEvents.generateData('after_mods', event => {
	// Set the vibration frequency of a step to 5.
	event.setVibrationFrequency('minecraft:step', 5)
})
```

## What it does

The loaded map records frequency 5 for the step event.

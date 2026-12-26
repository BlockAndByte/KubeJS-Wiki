---
title: Set engine soul values
topic_id: addon.kubejs-enderio.enderio-engine
kind: guide
addon_id: kubejs-enderio
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.enderio-engine.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Change the soul data that Ender IO loads for this entity.

## Syntax

`event.engine(entity, fluid, power, ticksPerMillibucket)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entity` | `'minecraft:pig'` | Entity to use for this operation. |
| `fluid` | `'minecraft:water'` | Fluid to use. |
| `power` | `7` | Power supplied by the engine. |
| `ticksPerMillibucket` | `22` | Number of ticks each millibucket of fuel lasts. |

`event.engine(entity, fluid, power, ticksPerMillibucket)` The pig entry uses water, 7 power and 22 ticks per millibucket.

## Example

```javascript
// Change one Ender IO soul entry when server data loads.
EnderIOEvents.soulData(event => {
	// Set engine soul values for the selected entity.
	// Entity, fluid, power, ticks per millibucket.
	event.engine('minecraft:pig', 'minecraft:water', 7, 22)
	console.info('Updated engine soul data')
})
```

## What it does

The pig engine entry used water and recorded 7 power and 22 ticks per millibucket.

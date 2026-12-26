---
title: Set a copper oxidation target
topic_id: core.server.set-a-copper-oxidation-target
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-a-copper-oxidation-target.example
section: Server scripts
related:
  - core.server.data-compost
  - core.server.set-a-biome-villager-type
  - core.server.set-a-copper-waxing-target
  - core.server.set-dungeon-spawner-weight
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.generateData(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ServerEvents.generateData` fires. |

`event.setOxidizable(from, to)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `from` | `'minecraft:copper_block'` | Original block before oxidation. |
| `to` | `'minecraft:weathered_copper'` | Block that replaces it after oxidation. |

`event.setOxidizable('minecraft:copper_block', 'minecraft:weathered_copper')` From, to.

## Example

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Set oxidizable using the values below.
	// From, to.
	event.setOxidizable('minecraft:copper_block', 'minecraft:weathered_copper')
})
```

## What it does

Makes weathered copper the next oxidation stage in the copper block data-map entry.

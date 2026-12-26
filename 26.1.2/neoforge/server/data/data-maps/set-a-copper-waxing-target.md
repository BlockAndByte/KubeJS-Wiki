---
title: Set a copper waxing target
topic_id: core.server.set-a-copper-waxing-target
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-a-copper-waxing-target.example
section: Server scripts
related:
  - core.server.set-a-biome-villager-type
  - core.server.set-a-copper-oxidation-target
  - core.server.set-dungeon-spawner-weight
  - core.server.set-a-parrot-imitation
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.generateData(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ServerEvents.generateData` fires. |

`event.setWaxable(from, to)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `from` | `'minecraft:copper_block'` | Unwaxed block to match. |
| `to` | `'minecraft:waxed_exposed_copper'` | Waxed block to use in its place. |

`event.setWaxable('minecraft:copper_block', 'minecraft:waxed_exposed_copper')` From, to.

## Example

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Set waxable using the values below.
	// From, to.
	event.setWaxable('minecraft:copper_block', 'minecraft:waxed_exposed_copper')
})
```

## What it does

Sets the copper block waxing target to waxed exposed copper.

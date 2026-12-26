---
title: Set a block heat source
topic_id: addon.powahjs.powah-heat
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-heat.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Assign a heat value to a block.

## Syntax

`PowahEvents.registerHeatSource(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PowahEvents.registerHeatSource` fires. |

`event.addBlock(block, temperature)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `block` | `'minecraft:obsidian'` | Block to use. |
| `temperature` | `350` | Temperature assigned to the heat source. |

`event.addBlock('minecraft:obsidian', 350)` Block, temperature.

## Example

```javascript
// Register a heat source for Powah.
PowahEvents.registerHeatSource(event => {
	// Give obsidian a heat value of 350.
	// Block, temperature.
	event.addBlock('minecraft:obsidian', 350)
})
```

## What it does

The heat source lookup returns 350 for obsidian.

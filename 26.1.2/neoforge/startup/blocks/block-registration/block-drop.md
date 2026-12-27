---
title: Disable block drops
topic_id: core.startup.block-drop
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-drop.example
section: Startup scripts
related:
  - core.startup.block-box
  - core.startup.block-solid
  - core.startup.block-suffocation
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).noDrops()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_drop'` | Registry name for the new entry. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_drop with the settings below.
	event.create('kubejs:block_drop').noDrops()
})
```

### Example with optional settings

Replace `event.create('kubejs:block_drop')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_drop').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The registered block has no loot table.

---
title: Disable redstone conduction
topic_id: core.startup.block-conduction
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-conduction.example
section: Startup scripts
related:
  - core.startup.block-solid
  - core.startup.block-suffocation
  - core.startup.block-water
  - core.startup.block-traits-thin
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).redstoneConductor(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_conduction'` | Registry name for the new entry. |
| `enabled` | `false` | Controls whether the block conducts redstone signals. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_conduction with the settings below.
	event.create('kubejs:block_conduction').redstoneConductor(false)
})
```

### Example with optional settings

Replace `event.create('kubejs:block_conduction')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_conduction').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The default state returns `false` for redstone conduction.

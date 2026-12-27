---
title: Disable block suffocation
topic_id: core.startup.block-suffocation
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-suffocation.example
section: Startup scripts
related:
  - core.startup.block-drop
  - core.startup.block-solid
  - core.startup.block-conduction
  - core.startup.block-water
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).suffocating(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_suffocation'` | Registry name for the new entry. |
| `enabled` | `false` | Controls whether entities inside the block can suffocate. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_suffocation with the settings below.
	event.create('kubejs:block_suffocation').suffocating(false)
})
```

### Example with optional settings

Replace `event.create('kubejs:block_suffocation')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_suffocation').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The default state returns `false` for the suffocation check.

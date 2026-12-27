---
title: Set block hardness
topic_id: core.startup.block-hardness
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hardness.example
section: Startup scripts
related:
  - core.startup.block-resistance
  - core.startup.block-friction
  - core.startup.block-falling-color
  - core.startup.block-tag
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).hardness(hardness)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hardness'` | Registry name for the new entry. |
| `hardness` | `4.5` | Controls how long the block takes to mine. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hardness with the settings below.
	event.create('kubejs:block_hardness').hardness(4.5)
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hardness')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hardness').resistance(6).soundType('wood').lightLevel(0.6)`

- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Sets the default state’s destroy speed (hardness) to 4.5.

For an existing block, [change its destroy speed](../block-modifications/change-block-properties.md).

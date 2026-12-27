---
title: Register an unbreakable block
topic_id: core.startup.block-unbreakable
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-unbreakable.example
section: Startup scripts
related:
  - core.startup.block-traits-plain
  - core.startup.register-a-light-emitting-block
  - core.startup.block-collision
  - core.startup.block-tool
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).unbreakable()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_unbreakable'` | Registry name for the new entry. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_unbreakable with the settings below.
	event.create('kubejs:block_unbreakable').unbreakable()
})
```

### Example with optional settings

Replace `event.create('kubejs:block_unbreakable')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_unbreakable').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The default state reports a destroy speed of `-1`, the unbreakable hardness value.

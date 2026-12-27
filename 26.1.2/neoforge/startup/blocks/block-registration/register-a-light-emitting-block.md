---
title: Register a light-emitting block
topic_id: core.startup.register-a-light-emitting-block
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-a-light-emitting-block.example
section: Startup scripts
related:
  - core.startup.block-traits-collision
  - core.startup.block-traits-plain
  - core.startup.block-unbreakable
  - core.startup.block-collision
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Use the block registry and set light emission with `.lightLevel()`. The builder accepts a fraction from 0 to 1. Call `.noItem()` to omit the corresponding inventory item.

## Syntax

`event.create(id).lightLevel(lightLevel).noItem()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:audit_light'` | Registry name for the new entry. |
| `lightLevel` | `0.6` | Amount of light emitted by the block. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:audit_light with the settings below.
	event.create('kubejs:audit_light').lightLevel(0.6).noItem()
})
```

### Example with optional settings

Replace `event.create('kubejs:audit_light')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:audit_light').hardness(2).resistance(6).soundType('wood')`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.

## What it does

Registers a block that emits light at level 9 and has no inventory item. In a test world, choose an empty space one block toward positive Z and place it with `/setblock ~ ~ ~1 kubejs:audit_light`.

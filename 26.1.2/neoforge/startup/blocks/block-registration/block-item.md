---
title: Configure a block item
topic_id: core.startup.block-item
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-item.example
section: Startup scripts
related:
  - core.startup.block-instrument
  - core.startup.block-traits-join
  - core.startup.block-copy
  - core.startup.block-box
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).item(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_item'` | Registry name for the new entry. |
| `callback` | `item => { … }` | Configures the item form of the registered block. |

`item.maxStackSize(count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `count` | `16` | Largest number of items permitted in one stack. |

`.item(callback)` gives access to the block’s item builder. `.maxStackSize(16)` sets the inventory stack limit.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_item with the settings below.
	event.create('kubejs:block_item').item(item => item.maxStackSize(16))
})
```

### Example with optional settings

Replace `event.create('kubejs:block_item')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_item').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Sets the corresponding block item’s stack limit to 16.

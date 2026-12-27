---
title: Allow sight through a block
topic_id: core.startup.block-view
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-view.example
section: Startup scripts
related:
  - core.startup.block-tagboth
  - core.startup.block-traits-dry
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).viewBlocking(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_view'` | Registry name for the new entry. |
| `enabled` | `false` | Controls whether the block obstructs a view through it. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_view with the settings below.
	event.create('kubejs:block_view').viewBlocking(false)
})
```

### Example with optional settings

Replace `event.create('kubejs:block_view')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_view').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The view-blocking check returns `false` for the default state.

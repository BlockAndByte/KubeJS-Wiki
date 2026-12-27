---
title: Detect an entity inside a block
topic_id: core.startup.block-hook-inside
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-inside.example
section: Startup scripts
related:
  - core.startup.block-hook-stepped
  - core.startup.block-hook-use
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).noCollision().entityInside(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_inside'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Runs while an entity intersects the block. |

`ctx.entity.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'inside'` | Scoreboard tag added to the entity. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_inside with the settings below.
	event
		.create('kubejs:block_hook_inside')
		.noCollision()
		.entityInside(ctx => ctx.entity.addTag('inside'))
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_inside')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_inside').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The inside callback added `inside` to the test player. The block has no collision.

---
title: Detect stepping on a block
topic_id: core.startup.block-hook-stepped
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-stepped.example
section: Startup scripts
related:
  - core.startup.block-hook-inside
  - core.startup.block-hook-use
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).steppedOn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_stepped'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Runs when an entity steps on the block. |

`ctx.entity.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'stepped'` | Scoreboard tag added to the entity. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_stepped with the settings below.
	event.create('kubejs:block_hook_stepped').steppedOn(ctx => ctx.entity.addTag('stepped'))
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_stepped')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_stepped').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Stepping on the block added the tag `stepped` to the test player.

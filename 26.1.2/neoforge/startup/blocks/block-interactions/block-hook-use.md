---
title: Handle a custom block right-click
topic_id: core.startup.block-hook-use
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-use.example
section: Startup scripts
related:
  - core.startup.block-hook-inside
  - core.startup.block-hook-stepped
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_use'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`ctx.entity.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'use'` | Scoreboard tag added to the entity. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_use with the settings below.
	event.create('kubejs:block_hook_use').rightClick(ctx => ctx.entity.addTag('use'))
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_use')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_use').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Using a stone item on the block with the main hand added the `use` tag to the player.

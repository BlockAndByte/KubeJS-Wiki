---
title: Run a random tick callback
topic_id: core.startup.block-hook-random
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-random.example
section: Startup scripts
related:
  - core.startup.block-hook-bouncy
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).randomTick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_random'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Runs when the game randomly ticks this block. |

`ctx.block.set(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:stone'` | Replacement value to store. |

`.randomTick(callback)` changes the block to stone when invoked. The registered block is replaced at that position.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_random with the settings below.
	event.create('kubejs:block_hook_random').randomTick(ctx => ctx.block.set('minecraft:stone'))
})
```

## What it does

The random tick callback replaced the test block with vanilla stone when invoked.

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
  - core.startup.block-hook-context
  - core.startup.block-hook-position
  - core.startup.block-hook-placement
  - core.startup.block-hook-bouncy
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.randomTick(callback)` changes the block to stone when invoked. The registered block is replaced at that position.

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.randomTick(ctx => ctx.block.set('minecraft:stone'))`.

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

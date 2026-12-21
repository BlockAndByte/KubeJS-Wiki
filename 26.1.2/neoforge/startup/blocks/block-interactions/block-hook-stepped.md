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
  - core.startup.block-hook-rotate
  - core.startup.block-hook-inside
  - core.startup.block-hook-use
  - core.startup.block-hook-face
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.steppedOn(ctx => ctx.entity.addTag('stepped'))`.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_stepped with the settings below.
	event.create('kubejs:block_hook_stepped').steppedOn(ctx => ctx.entity.addTag('stepped'))
})
```

## What it does

Stepping on the block added the tag `stepped` to the test player.

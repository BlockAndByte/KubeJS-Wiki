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
  - core.startup.block-hook-face
  - core.startup.block-hook-direction
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.rightClick(ctx => ctx.entity.addTag('use'))`.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_use with the settings below.
	event.create('kubejs:block_hook_use').rightClick(ctx => ctx.entity.addTag('use'))
})
```

## What it does

Using a stone item on the block with the main hand added the `use` tag to the player.

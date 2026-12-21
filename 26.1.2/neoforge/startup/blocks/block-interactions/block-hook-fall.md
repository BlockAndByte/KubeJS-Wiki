---
title: Check the fall height
topic_id: core.startup.block-hook-fall
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-fall.example
section: Startup scripts
related:
  - core.startup.block-hook-fluid
  - core.startup.block-hook-secondary
  - core.startup.block-hook-default
  - core.startup.block-hook-properties
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_fall with the settings below.
	event.create('kubejs:block_hook_fall').fallenOn(ctx => {
		if (ctx.fallHeight >= 3) ctx.entity.addTag('fall')
	})
})
```

## What it does

Passing a fall height of four blocks to the landing callback added the `fall` tag.

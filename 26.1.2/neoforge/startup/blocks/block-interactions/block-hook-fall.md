---
title: Check the fall height
topic_id: core.startup.block-hook-fall
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-fall.example
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).fallenOn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_fall'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Handles an entity landing on the block. |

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

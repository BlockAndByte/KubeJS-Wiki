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
  - core.startup.block-hook-properties
  - core.startup.block-hook-rotate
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

`ctx.entity.addTag('inside')`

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

## What it does

The inside callback added `inside` to the test player. The block has no collision.

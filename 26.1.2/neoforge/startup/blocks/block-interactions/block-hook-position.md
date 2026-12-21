---
title: Read the placement position
topic_id: core.startup.block-hook-position
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-position.example
section: Startup scripts
related:
  - core.startup.block-hook-direction
  - core.startup.block-hook-context
  - core.startup.block-hook-random
  - core.startup.block-hook-placement
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.defaultState(callback)` starts with `lit` off. `.placementState(callback)` turns it on when `ctx.clickedBlock.pos.equals(ctx.clickedPos)) ctx.set(P.LIT, true` is true.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`ctx.set(P.LIT, false)` Property, new value.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Load the BlockStateProperties Java class.
	const P = Java.loadClass(
		'net.minecraft.world.level.block.state.properties.BlockStateProperties'
	)
	// Register kubejs:block_hook_position with the settings below.
	event
		.create('kubejs:block_hook_position')
		.property(P.LIT)
		// Property, new value.
		.defaultState(ctx => ctx.set(P.LIT, false))
		.placementState(ctx => {
			// Property, new value.
			if (ctx.clickedBlock.pos.equals(ctx.clickedPos)) ctx.set(P.LIT, true)
		})
})
```

## What it does

The clicked block and the placement context returned the same position. The placement callback changed `lit` from `false` to `true`. This example checks the state property only.

---
title: Read the placement hand and item
topic_id: core.startup.block-hook-context
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-context.example
section: Startup scripts
related:
  - core.startup.block-hook-face
  - core.startup.block-hook-direction
  - core.startup.block-hook-position
  - core.startup.block-hook-random
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.defaultState(callback)` starts with `lit` off. `.placementState(callback)` turns it on when `ctx.hand.name() === 'MAIN_HAND' && ctx.item.id === 'minecraft:stone'` is true.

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
	// Register kubejs:block_hook_context with the settings below.
	event
		.create('kubejs:block_hook_context')
		.property(P.LIT)
		// Property, new value.
		.defaultState(ctx => ctx.set(P.LIT, false))
		.placementState(ctx => {
			if (ctx.hand.name() === 'MAIN_HAND' && ctx.item.id === 'minecraft:stone')
				// Property, new value.
				ctx.set(P.LIT, true)
		})
})
```

## What it does

The main-hand stone item matched both checks. The placement callback changed `lit` from `false` to `true`. This example checks the state property only.

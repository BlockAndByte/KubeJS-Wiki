---
title: Set a property on placement
topic_id: core.startup.block-hook-placement
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-placement.example
section: Startup scripts
related:
  - core.startup.block-hook-position
  - core.startup.block-hook-random
  - core.startup.block-hook-bouncy
  - core.startup.block-hook-velocity
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.defaultState(callback)` starts with `lit` off. `.placementState(callback)` turns it on during placement.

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
	// Register kubejs:block_hook_placement with the settings below.
	event
		.create('kubejs:block_hook_placement')
		.property(P.LIT)
		// Property, new value.
		.defaultState(ctx => ctx.set(P.LIT, false))
		// Property, new value.
		.placementState(ctx => ctx.set(P.LIT, true))
})
```

## What it does

The default state had `lit` off and the placement state had it on.

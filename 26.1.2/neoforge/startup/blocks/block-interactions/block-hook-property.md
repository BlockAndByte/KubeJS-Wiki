---
title: Check a block property before setting it
topic_id: core.startup.block-hook-property
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-property.example
section: Startup scripts
related:
  - core.startup.block-hook-bounce
  - core.startup.block-hook-mirror
  - core.startup.block-hook-player
  - core.startup.block-hook-fluid
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.defaultState(callback)` starts with `lit` off. `.placementState(callback)` turns it on when `ctx.hasProperty(P.LIT) && !ctx.get(P.LIT)) ctx.set(P.LIT, true` is true.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`ctx.hasProperty(P.LIT)` Property, new value.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Load the BlockStateProperties Java class.
	const P = Java.loadClass(
		'net.minecraft.world.level.block.state.properties.BlockStateProperties'
	)
	// Register kubejs:block_hook_property with the settings below.
	event
		.create('kubejs:block_hook_property')
		.property(P.LIT)
		// Property, new value.
		.defaultState(ctx => ctx.set(P.LIT, false))
		.placementState(ctx => {
			// Property, new value.
			if (ctx.hasProperty(P.LIT) && !ctx.get(P.LIT)) ctx.set(P.LIT, true)
		})
})
```

## What it does

The property existed and its initial value was false. The placement callback changed `lit` from `false` to `true`. This example checks the state property only.

---
title: Change a property when mirrored
topic_id: core.startup.block-hook-mirror
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-mirror.example
section: Startup scripts
related:
  - core.startup.block-hook-replace
  - core.startup.block-hook-bounce
  - core.startup.block-hook-property
  - core.startup.block-hook-player
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.mirrorState(callback)` toggles the current `LIT` property. The callback does not restrict the toggle to one mirror direction.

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
	// Register kubejs:block_hook_mirror with the settings below.
	event
		.create('kubejs:block_hook_mirror')
		.property(P.LIT)
		// Property, new value.
		.defaultState(ctx => ctx.set(P.LIT, false))
		// Property, new value.
		.mirrorState(ctx => ctx.set(P.LIT, !ctx.getValue(P.LIT)))
})
```

## What it does

A left-right mirror changed `lit` from `false` to `true`.

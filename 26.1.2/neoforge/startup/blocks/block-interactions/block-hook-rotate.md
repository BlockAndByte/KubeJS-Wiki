---
title: Cycle a property on rotation
topic_id: core.startup.block-hook-rotate
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-rotate.example
section: Startup scripts
related:
  - core.startup.block-hook-default
  - core.startup.block-hook-properties
  - core.startup.block-hook-inside
  - core.startup.block-hook-stepped
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.rotateState(callback)` cycles the boolean `LIT` property on rotation. The example checks a clockwise quarter turn.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`ctx.cycle(P.LIT)`

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Load the BlockStateProperties Java class.
	const P = Java.loadClass(
		'net.minecraft.world.level.block.state.properties.BlockStateProperties'
	)
	// Register kubejs:block_hook_rotate with the settings below.
	event
		.create('kubejs:block_hook_rotate')
		.property(P.LIT)
		// Property, new value.
		.defaultState(ctx => ctx.set(P.LIT, false))
		.rotateState(ctx => ctx.cycle(P.LIT))
})
```

## What it does

A clockwise quarter turn changed `lit` from `false` to `true`.

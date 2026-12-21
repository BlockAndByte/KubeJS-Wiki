---
title: Choose a default block state
topic_id: core.startup.block-hook-default
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-default.example
section: Startup scripts
related:
  - core.startup.block-hook-secondary
  - core.startup.block-hook-fall
  - core.startup.block-hook-properties
  - core.startup.block-hook-rotate
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Register `P.LIT` with `.property` before setting the initial boolean in `.defaultState(callback)`.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`ctx.set(P.LIT, true)` Property, new value.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Load the BlockStateProperties Java class.
	const P = Java.loadClass(
		'net.minecraft.world.level.block.state.properties.BlockStateProperties'
	)
	// Register kubejs:block_hook_default with the settings below.
	event
		.create('kubejs:block_hook_default')
		.property(P.LIT)
		// Property, new value.
		.defaultState(ctx => ctx.set(P.LIT, true))
})
```

## What it does

The registered block starts with `lit` set to `true`. This checks the property value only.

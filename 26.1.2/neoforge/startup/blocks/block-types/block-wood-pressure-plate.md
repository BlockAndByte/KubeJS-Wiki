---
title: Use oak behavior for a pressure plate
topic_id: core.startup.block-wood-pressure-plate
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-wood-pressure-plate.example
section: Startup scripts
related:
  - core.startup.block-wood-button
  - core.startup.block-type-pressure-plate
  - core.startup.block-plate-time
  - core.startup.block-button-time
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Pass `BlockSetType.OAK` to `.behaviour(...)` on the pressure plate builder.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_wood_pressure_plate with the settings below.
	event
		// ID, builder type.
		.create('kubejs:block_wood_pressure_plate', 'pressure_plate')
		.behaviour(
			Java.loadClass('net.minecraft.world.level.block.state.properties.BlockSetType').OAK
		)
})
```

## What it does

The registered pressure plate uses `minecraft:block.wood.break` with the oak block set.

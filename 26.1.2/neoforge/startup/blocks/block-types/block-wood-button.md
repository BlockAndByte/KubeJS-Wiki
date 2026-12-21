---
title: Use oak behavior for a button
topic_id: core.startup.block-wood-button
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-wood-button.example
section: Startup scripts
related:
  - core.startup.block-wood-pressure-plate
  - core.startup.block-button-time
  - core.startup.block-type-button
  - core.startup.block-plate-time
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Pass `BlockSetType.OAK` to `.behaviour(...)` on the button builder.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_wood_button with the settings below.
	event
		// ID, builder type.
		.create('kubejs:block_wood_button', 'button')
		.behaviour(
			Java.loadClass('net.minecraft.world.level.block.state.properties.BlockSetType').OAK
		)
})
```

## What it does

The registered button uses `minecraft:block.wood.break` with the oak block set.

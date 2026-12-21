---
title: "Mirror a horizontal facing property"
topic_id: core.startup.mirror-facing
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.mirror-facing.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/mirror-facing.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`ctx.mirror(direction)` returns the transformed direction. Write it back to the horizontal facing property.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	// Load the vanilla state properties.
	const Props = Java.loadClass(
		'net.minecraft.world.level.block.state.properties.BlockStateProperties'
	)
	// Choose horizontal facing.
	const face = Props.HORIZONTAL_FACING
	event
		.create('compass')
		.property(face)
		// Mirror a horizontal facing property.
		.defaultState(ctx => ctx.set(face, 'north'))
		.mirrorState(ctx => {
			// Read the current direction.
			const d = ctx.getOptionalValue(face).get()
			if (ctx.getOptionalValue(Props.LIT).isPresent()) throw Error('Unexpected lit')
			if (!ctx.getValues().containsKey(face)) throw Error('Missing facing')
			// Identify a left-right mirror.
			const flip = ctx.getMirror().name() === 'LEFT_RIGHT'
			if ((ctx.getRotation(d).name() === 'CLOCKWISE_180') !== flip)
				throw Error('Unexpected rotation')
			// Mirror a horizontal facing property.
			ctx.setValue(face, ctx.mirror(d))
		})
})
```

## What it does

For a north-facing block, `ctx.mirror(d)` returned south during the left-right mirror. Writing that direction with `ctx.setValue(face, ctx.mirror(d))` changed the resulting state. Mirroring south front-to-back kept it pointing south. Mirroring a north-facing furnace with LEFT_RIGHT gave south. The reported rotation for north was 180 degrees.

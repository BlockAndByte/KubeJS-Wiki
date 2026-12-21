---
title: "Check for a block state property"
topic_id: core.startup.optional-property
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.optional-property.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/optional-property.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`ctx.getOptionalValue(property)` can return an empty optional. The example registers facing and checks that lit is absent.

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
		// Check for a block state property.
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
			// Check for a block state property.
			ctx.setValue(face, ctx.mirror(d))
		})
})
```

## What it does

Inside the mirror callback, `ctx.getOptionalValue(face)` held the horizontal direction and `ctx.getOptionalValue(Props.LIT).isPresent()` was false. The state values map included the facing key. The furnace supplied its facing property and no optional power value. The existing furnace state already had its property transitions. Calling `populateNeighbours()` again raised IllegalStateException. Setting the facing to east through the callback still worked and left the original facing north.

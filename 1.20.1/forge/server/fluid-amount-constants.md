---
title: "Look up fluid amount constants"
topic_id: core.server.fluid-amount-constants
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-amount-constants.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/fluid-amount-constants.js`

## Syntax

`FluidAmounts.BUCKET` gives the bucket volume. Look for the `fluid` log line among the other helper checks.

## Example

```javascript
// Look up fluid amount constants.
ServerEvents.loaded(event => {
	// Look up fluid amount constants.
	const key = new ResourceLocation('minecraft', 'stone')
	// Parse the example UUID.
	const id = UUID.fromString('12345678-1234-1234-1234-123456789abc')
	// Configure a two-second notification.
	const note = Notification.make(n => {
		n.text = Component.of('Oak')
		n.duration = Duration.ofSeconds(2)
	})
	// Prepare an output item for the type checks.
	const result = OutputItem.of('minecraft:diamond_hoe')
	console.info(
		'base ' +
			[
				key,
				UUID.toString(id),
				id.toString(),
				UUID.fromString(UUID.toString(id)).equals(id),
				JavaMath.sqrt(81),
				SECOND,
				MINUTE,
				HOUR,
				note.text.string,
				note.duration.toMillis()
			].join('/')
	)
	console.info(
		'fluid ' +
			[
				FluidAmounts.BUCKET,
				FluidAmounts.MILLIBUCKET,
				FluidAmounts.B,
				FluidAmounts.MB,
				FluidAmounts.INGOT,
				FluidAmounts.NUGGET,
				FluidAmounts.METAL_BLOCK,
				FluidAmounts.BOTTLE
			].join('/')
	)
	console.info(
		'types ' +
			[
				Item.of(Items.STICK).id,
				BlockStatePredicate.of('minecraft:stone').testBlock(Blocks.STONE),
				Direction.up === Facing.UP,
				Direction.ALL.size(),
				Stats.JUMP,
				BlockProperties.FACING.name,
				SoundType.STONE != null,
				DamageSource != null,
				InputItem.of('minecraft:stick').count,
				result.item.id
			].join('/')
	)
})
```

## What it does

In this Forge build, `FluidAmounts.BUCKET` and `B` equal 1000 mB. `MILLIBUCKET` and `MB` equal 1 mB. `BOTTLE` is 250 mB, `INGOT` is 90 mB, `NUGGET` is 10 mB and `METAL_BLOCK` is 810 mB.

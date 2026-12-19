---
title: "Read the six directions"
topic_id: core.server.direction-alias
kind: guide
folders:
  - server_scripts
examples:
  - core.server.direction-alias.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/direction-alias.js`

```javascript
// Read the six directions.
ServerEvents.loaded(event => {
	// Read the six directions.
	const key = new ResourceLocation('minecraft', 'stone')
	const id = UUID.fromString('12345678-1234-1234-1234-123456789abc')
	const note = Notification.make(n => {
		n.text = Component.of('Oak')
		n.duration = Duration.ofSeconds(2)
	})
	const result = OutputItem.of('minecraft:diamond_hoe')
	console.info(
		'CORE1201 base ' +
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
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 fluid ' +
			[
				FluidAmounts.BUCKET,
				FluidAmounts.MILLIBUCKET,
				FluidAmounts.B,
				FluidAmounts.MB,
				FluidAmounts.INGOT,
				FluidAmounts.NUGGET,
				FluidAmounts.METAL_BLOCK,
				FluidAmounts.BOTTLE
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 types ' +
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
			].join('/') +
			' END'
	)
})
```

## What it does

`Direction.ALL` contained six entries. The lowercase `Direction.up` and uppercase `Facing.UP` referred to the same direction.

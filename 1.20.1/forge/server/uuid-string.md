---
title: "Format and parse a UUID"
topic_id: core.server.uuid-string
kind: guide
folders:
  - server_scripts
examples:
  - core.server.uuid-string.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/uuid-string.js`

## Syntax

`UUID.fromString(value)` parses the identifier. Use `UUID.toString` to read the formatted value.

## Example

```javascript
// Format and parse a UUID.
ServerEvents.loaded(event => {
	// Format and parse a UUID.
	const key = new ResourceLocation('minecraft', 'stone')
	// Parse the example UUID.
	const id = UUID.fromString('12345678-1234-1234-1234-123456789abc')
	// Build a timed notification.
	const note = Notification.make(n => {
		n.text = Component.of('Oak')
		n.duration = Duration.ofSeconds(2)
	})
	// Prepare the example output.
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

Use `UUID.fromString(value)` for a hyphenated or compact UUID. Calling `UUID.toString(id)` produced 32 hexadecimal digits. Calling `id.toString()` preserved the hyphens.

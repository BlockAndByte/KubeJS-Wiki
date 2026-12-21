---
title: "Copy food properties"
topic_id: core.server.copy-food-properties
kind: guide
folders:
  - server_scripts
examples:
  - core.server.copy-food-properties.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/copy-food-properties.js`

## Syntax

`new Food(first)` initializes a builder from existing food properties. Read the `food` log line after the separate shape checks.

## Example

```javascript
// Copy food properties.
ServerEvents.loaded(event => {
	// Load the shape builder.
	const Builder = Java.loadClass('dev.latvian.mods.kubejs.block.BlockBuilder')
	// Load the bounding box class.
	const Box = Java.loadClass('net.minecraft.world.phys.AABB')
	// Copy food properties.
	const a = new Box(0, 0, 0, 0.25, 1, 1)
	// Copy food properties.
	const b = new Box(0.75, 0, 0, 1, 1, 1)
	// Build the default shape.
	const all = Builder.createShape([])
	// Use only the left box.
	const left = Builder.createShape([a])
	// Combine both boxes.
	const pair = Builder.createShape([a, b])
	console.info(
		'boxes ' +
			[
				all.bounds().getXsize(),
				left.bounds().getXsize(),
				pair.toAabbs().size(),
				pair.bounds().getXsize()
			].join('/')
	)
	// Load the food builder.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	// Create the original food properties.
	const first = new Food()
		.hunger(3)
		.saturation(0.5)
		.alwaysEdible()
		.fastToEat()
		.meat()
		.build()
	// Change hunger and the meat flag on a copy.
	const copy = new Food(first).hunger(5).meat(false).build()
	function info(f) {
		return [
			f.nutrition,
			f.saturationModifier,
			f.canAlwaysEat(),
			f.isFastFood(),
			f.isMeat()
		].join('/')
	}
	console.info('food ' + [info(first), info(copy)].join(','))
})
```

## What it does

Construct a FoodBuilder from existing food properties before changing them. The copy kept its saturation, fast eating and always-edible flags. Changing hunger and meat status on the copy left the original food unchanged. With a null context and existing food properties, the two-argument FoodBuilder.of call returned the original apple properties. A string and null each returned null.

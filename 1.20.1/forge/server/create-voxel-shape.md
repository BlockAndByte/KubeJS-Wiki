---
title: "Combine boxes into a block shape"
topic_id: core.server.create-voxel-shape
kind: guide
folders:
  - server_scripts
examples:
  - core.server.create-voxel-shape.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/create-voxel-shape.js`

```javascript
// Combine boxes into a block shape.
ServerEvents.loaded(event => {
	const Builder = Java.loadClass('dev.latvian.mods.kubejs.block.BlockBuilder')
	const Box = Java.loadClass('net.minecraft.world.phys.AABB')
	// Combine boxes into a block shape.
	const a = new Box(0, 0, 0, 0.25, 1, 1)
	// Combine boxes into a block shape.
	const b = new Box(0.75, 0, 0, 1, 1, 1)
	const all = Builder.createShape([])
	const left = Builder.createShape([a])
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
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	const first = new Food()
		.hunger(3)
		.saturation(0.5)
		.alwaysEdible()
		.fastToEat()
		.meat()
		.build()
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

BlockBuilder.createShape accepted a list of AABB boxes. An empty list returned a full cube. One quarter-width box kept its width, and two separated boxes left a gap.

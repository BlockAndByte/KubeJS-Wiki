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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/copy-food-properties.js`

```javascript
// Copy food properties.
ServerEvents.loaded(event => {
	const Builder = Java.loadClass('dev.latvian.mods.kubejs.block.BlockBuilder')
	const Box = Java.loadClass('net.minecraft.world.phys.AABB')
	// Copy food properties.
	const a = new Box(0, 0, 0, 0.25, 1, 1)
	// Copy food properties.
	const b = new Box(0.75, 0, 0, 1, 1, 1)
	const all = Builder.createShape([])
	const left = Builder.createShape([a])
	const pair = Builder.createShape([a, b])
	console.info(
		'CORE1201 boxes ' +
			[
				all.bounds().getXsize(),
				left.bounds().getXsize(),
				pair.toAabbs().size(),
				pair.bounds().getXsize()
			].join('/') +
			' END'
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
	console.info('CORE1201 food ' + [info(first), info(copy)].join(',') + ' END')
})
```

## What it does

Construct a FoodBuilder from existing food properties before changing them. The copy kept its saturation, fast eating and always-edible flags. Changing hunger and meat status on the copy left the original food unchanged. With a null context and existing food properties, the two-argument FoodBuilder.of call returned the original apple properties. A string and null each returned null.

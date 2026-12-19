---
title: "Clear a fluid stack's chance"
topic_id: core.server.fluid-remove-chance
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-remove-chance.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/fluid-remove-chance.js`

```javascript
// Clear a fluid stack's chance.
ServerEvents.loaded(event => {
	const water = Fluid.water(250)
	water.nbt = { rank: 3 }
	water.chance = 0.75
	const raw = water.toJson()
	const data = JSON.parse(String(raw))
	const parser = Java.loadClass('dev.latvian.mods.kubejs.fluid.FluidStackJS')
	const restored = parser.fromJson(raw)
	const has = water.hasChance()
	water.removeChance()
	water.nbt = null
	console.info(
		'CORE1201 raw ' +
			[data.fluid, data.amount, data.chance, String(data.nbt).includes('rank')].join(
				'/'
			) +
			' END'
	)
	console.info(
		'CORE1201 restored ' +
			[
				restored.id,
				restored.amount,
				restored.hasChance(),
				restored.nbt.rank,
				restored.withChance(data.chance).chance
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 clear ' +
			[
				has,
				water.hasChance(),
				water.toJson().has('chance'),
				water.toJson().has('nbt')
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 backing ' +
			[Fluid.getId(water.fluid), water.fluidStack.amount].join('/') +
			' END'
	)
})
```

## What it does

Calling `water.removeChance()` made `hasChance()` return false and removed the chance field from the serialized data. Assigning null to the NBT property also removed its field.

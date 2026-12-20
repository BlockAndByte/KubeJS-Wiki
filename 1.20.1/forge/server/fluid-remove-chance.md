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
		'raw ' +
			[data.fluid, data.amount, data.chance, String(data.nbt).includes('rank')].join(
				'/'
			)
	)
	console.info(
		'restored ' +
			[
				restored.id,
				restored.amount,
				restored.hasChance(),
				restored.nbt.rank,
				restored.withChance(data.chance).chance
			].join('/')
	)
	console.info(
		'clear ' +
			[
				has,
				water.hasChance(),
				water.toJson().has('chance'),
				water.toJson().has('nbt')
			].join('/')
	)
	console.info(
		'backing ' +
			[Fluid.getId(water.fluid), water.fluidStack.amount].join('/')
	)
})
```

## What it does

Calling `water.removeChance()` made `hasChance()` return false and removed the chance field from the serialized data. Assigning null to the NBT property also removed its field.

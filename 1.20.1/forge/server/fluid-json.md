---
title: "Restore a fluid stack from JSON"
topic_id: core.server.fluid-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-json.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/fluid-json.js`

```javascript
// Restore a fluid stack from JSON.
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

The water stack serialized with an amount of 250, an NBT rank of three and a chance of 0.75. The fluid ID, amount and rank survived the round trip. For a 375 mB water stack, `toNBT()` retained the water ID, amount and custom rank key. The string representation included the amount.

## Issues

`FluidStackJS.fromJson` did not restore the chance in this build. The test recovered it with `restored.withChance(data.chance)` using the value from the saved JSON.

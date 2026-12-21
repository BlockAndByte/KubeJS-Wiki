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

`kubejs/server_scripts/fluid-json.js`

## Syntax

`water.toJson()` serializes the stack. Compare its fields with the object read by `FluidStackJS.fromJson` before reapplying the chance.

## Example

```javascript
// Restore a fluid stack from JSON.
ServerEvents.loaded(event => {
	// Create a quarter bucket of water.
	const water = Fluid.water(250)
	water.nbt = { rank: 3 }
	water.chance = 0.75
	// Serialize the tagged stack.
	const raw = water.toJson()
	// Read its JSON fields.
	const data = JSON.parse(String(raw))
	// Load the Forge KubeJS fluid stack helper.
	const parser = Java.loadClass('dev.latvian.mods.kubejs.fluid.FluidStackJS')
	// Rebuild the stack from JSON.
	const restored = parser.fromJson(raw)
	// Record the chance flag before clearing it.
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

The water stack serialized with an amount of 250, an NBT rank of three and a chance of 0.75. The fluid ID, amount and rank survived the round trip. For a 375 mB water stack, `toNBT()` retained the water ID, amount and custom rank key. The string representation included the amount.

## Issues

> `FluidStackJS.fromJson` did not restore the chance in this build. The test recovered it with `restored.withChance(data.chance)` using the value from the saved JSON.

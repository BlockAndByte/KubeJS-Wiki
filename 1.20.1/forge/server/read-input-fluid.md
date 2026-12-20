---
title: "Serialize an input fluid"
topic_id: core.recipes.read-input-fluid
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.read-input-fluid.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/read-input-fluid.js`

```javascript
// Serialize an input fluid.
ServerEvents.recipes(event => {
	// Serialize an input fluid.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, r => {
		const input = 'minecraft:diamond'
		const output = Item.of('minecraft:diamond_hoe')
		const water = Fluid.water(250)
		const lava = Fluid.lava(500)
		const a = r.writeInputItem(r.readInputItem(input))
		const b = r.writeOutputItem(r.readOutputItem(output))
		const c = r.writeInputFluid(r.readInputFluid(water))
		const d = r.writeOutputFluid(r.readOutputFluid(lava))
		console.info(
			'CORE1201 item ' +
				[
					r.inputItemHasPriority(input),
					r.outputItemHasPriority(output),
					a.get('item').asString,
					b.get('item').asString,
					b.get('count').asInt
				].join('/') +
				' END'
		)
		console.info(
			'CORE1201 fluid ' +
				[
					r.inputFluidHasPriority(water),
					r.outputFluidHasPriority(lava),
					c.get('amount').asInt,
					d.get('amount').asInt
				].join('/') +
				' END'
		)
		console.info(
			'CORE1201 mixed ' +
				[
					r.inputFluidHasPriority(a),
					r.outputFluidHasPriority(b),
					r.inputFluidHasPriority(c),
					r.outputFluidHasPriority(d)
				].join('/') +
				' END'
		)
	})
})
```

## What it does

The recipe helper `r.writeInputFluid(r.readInputFluid(Fluid.water(250)))` preserved the water amount of 250. This checks the helper without adding a fluid input to a crafting recipe. The input fluid helper matched 125 mB and 375 mB of water and rejected lava. With water as the replacement for 500 mB of lava, the returned stack held 500 mB of water. This checks the replacement helper directly.

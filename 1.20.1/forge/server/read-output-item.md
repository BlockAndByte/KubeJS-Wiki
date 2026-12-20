---
title: "Serialize an output item"
topic_id: core.recipes.read-output-item
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.read-output-item.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/read-output-item.js`

```javascript
// Serialize an output item.
ServerEvents.recipes(event => {
	// Serialize an output item.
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
			'item ' +
				[
					r.inputItemHasPriority(input),
					r.outputItemHasPriority(output),
					a.get('item').asString,
					b.get('item').asString,
					b.get('count').asInt
				].join('/')
		)
		console.info(
			'fluid ' +
				[
					r.inputFluidHasPriority(water),
					r.outputFluidHasPriority(lava),
					c.get('amount').asInt,
					d.get('amount').asInt
				].join('/')
		)
		console.info(
			'mixed ' +
				[
					r.inputFluidHasPriority(a),
					r.outputFluidHasPriority(b),
					r.inputFluidHasPriority(c),
					r.outputFluidHasPriority(d)
				].join('/')
		)
	})
})
```

## What it does

Passing the diamond hoe stack through `readOutputItem()` and `writeOutputItem()` preserved its item ID and count of one.

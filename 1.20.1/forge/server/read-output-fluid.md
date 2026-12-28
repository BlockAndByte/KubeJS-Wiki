---
title: "Serialize an output fluid"
topic_id: core.recipes.read-output-fluid
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.read-output-fluid.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/read-output-fluid.js`

## Syntax

`r.readOutputFluid(lava)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `lava` | `lava` | Fluid definition to read as a recipe output. |

Read the fourth value on the fluid line. The diamond hoe recipe supplies the context for the conversion.

## Example

```javascript
// Serialize an output fluid.
ServerEvents.recipes(event => {
	// Serialize an output fluid.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, r => {
		// Use a diamond as the input.
		let input = 'minecraft:diamond'
		// Create the hoe output stack.
		let output = Item.of('minecraft:diamond_hoe')
		// Prepare 250 mB of water for the input.
		let water = Fluid.water(250)
		// Prepare 500 mB of lava for the output.
		let lava = Fluid.lava(500)
		// Serialize the diamond ingredient.
		let a = r.writeInputItem(r.readInputItem(input))
		// Serialize the hoe result.
		let b = r.writeOutputItem(r.readOutputItem(output))
		// Serialize the water input.
		let c = r.writeInputFluid(r.readInputFluid(water))
		// Serialize the lava output.
		let d = r.writeOutputFluid(r.readOutputFluid(lava))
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

The output retained 500 mB of lava. The fluid priority checks recognized fluid JSON and rejected item JSON.

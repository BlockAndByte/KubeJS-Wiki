---
title: "Serialize an input item"
topic_id: core.recipes.read-input-item
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.read-input-item.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/read-input-item.js`

## Syntax

`r.readInputItem(input)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `input` | `input` | Ingredient to process. |

Read the third value on the item line. The diamond hoe recipe supplies the context for the conversion.

## Example

```javascript
// Serialize an input item.
ServerEvents.recipes(event => {
	// Serialize an input item.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, r => {
		// Use a diamond as the input.
		const input = 'minecraft:diamond'
		// Create the hoe output stack.
		const output = Item.of('minecraft:diamond_hoe')
		// Prepare 250 mB of water for the input.
		const water = Fluid.water(250)
		// Prepare 500 mB of lava for the output.
		const lava = Fluid.lava(500)
		// Serialize the diamond ingredient.
		const a = r.writeInputItem(r.readInputItem(input))
		// Serialize the hoe result.
		const b = r.writeOutputItem(r.readOutputItem(output))
		// Serialize the water input.
		const c = r.writeInputFluid(r.readInputFluid(water))
		// Serialize the lava output.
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

The ingredient object retained the diamond ID.

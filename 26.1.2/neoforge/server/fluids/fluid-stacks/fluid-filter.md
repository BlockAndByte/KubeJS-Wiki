---
title: Match fluid components
topic_id: core.server.fluid-filter
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-filter.example
section: Server scripts
related:
  - core.server.fluid-registry
  - core.server.fluid-types
  - core.server.fluid-component-match
  - core.server.fluid-amounts
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Fluid.ingredientOf(ids, components, strict)` filters by fluid and component data. The second filter explicitly enables strict matching.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial data value.
	const data = { 'minecraft:custom_name': 'Spring Water' }
	// Fluid ID, amount in mB, components.
	const water = Fluid.of('minecraft:water', 500, data)
	// Store the ingredient of result in a.
	// Ingredients, component requirements.
	const a = Fluid.ingredientOf(['minecraft:water'], data)
	// Store the ingredient of result in b.
	// Ingredients, component requirements, strict matching.
	const b = Fluid.ingredientOf(['minecraft:water'], data, true)
	console.info(
		'fluid-filter ' + (a.test(water) + ' ' + b.test(water) + ' ' + b.test(Fluid.water()))
	)
})
```

## What it does

Both filters matched water carrying the custom name. The filter with the final `true` rejected plain water.

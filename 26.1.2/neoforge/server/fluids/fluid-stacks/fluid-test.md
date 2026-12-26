---
title: "Match a fluid ingredient"
topic_id: core.server.fluid-test
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-test.example
section: Server scripts
related:
  - core.server.fluid-sized
  - core.server.fluid-format-water-test
  - core.server.fluid-fractions
---

Choose the form that fits your script. Run the examples separately.

## Test a fluid ingredient

**Folder** [`kubejs/server_scripts/`](../../index.md)

### Syntax

`Fluid.ingredientOf(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:water'` | Identifies the entry. |

`water.test(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Fluid.water()` | Item stack to use. |

`Fluid.ingredientOf(id)` creates the ingredient. Pass each stack to `.test(stack)` to check whether it matches.

### Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the ingredient of result in water.
	const water = Fluid.ingredientOf('minecraft:water')
	console.info('fluid-test ' + (water.test(Fluid.water()) + ' ' + water.test(Fluid.lava())))
})
```

### What it does

The ingredient accepts water and rejects lava.

## Match fluid components

**Folder** [`kubejs/server_scripts/`](../../index.md)

### Syntax

`Fluid.ingredientOf(fluids, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fluids` | `['minecraft:water']` | Fluids eligible to match before components are checked. |
| `data` | `data` | Component data supplied alongside the item or fluid. |

`Fluid.ingredientOf(ids, components, strict)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ids` | `['minecraft:water']` | Fluid alternatives to match. |
| `components` | `data` | Components required on the matching stack. |
| `strict` | `true` | When enabled, extra components prevent a match. |

`Fluid.ingredientOf(ids, components, strict)` filters by fluid and component data. The second filter explicitly enables strict matching.

### Example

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

### What it does

Both filters matched water carrying the custom name. The filter with the final `true` rejected plain water.

## Match fluid components exactly

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

### Syntax

`Fluid.ingredientOf(ids, components, strict)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ids` | `['minecraft:water']` | Fluid alternatives to match. |
| `components` | `data` | Components required on the matching stack. |
| `strict` | `false` | When enabled, extra components prevent a match. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

`Fluid.ingredientOf(ids, components, strict)` takes a list of IDs and the required components. Set `strict` to `true` to reject extra components.

### Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Require the name Spring.
	const data = {'minecraft:custom_name':'Spring'}
	// Allow additional components.
	// Ingredients, component requirements, strict matching.
	const normal = Fluid.ingredientOf(['minecraft:water'],data,false)
	// Require an exact component match.
	// Ingredients, component requirements, strict matching.
	const strict = Fluid.ingredientOf(['minecraft:water'],data,true)
	// Give the named water a repair cost as well.
	// Fluid ID, amount in mB, components.
	const extra = Fluid.of('minecraft:water',250,{'minecraft:custom_name':'Spring','minecraft:repair_cost':2})
	// Compare plain water, named water, extra data and named lava.
	// Fluid ID, amount in mB, components.
	const samples = [Fluid.water(250),Fluid.of('minecraft:water',250,data),extra,Fluid.of('minecraft:lava',250,data)]
	console.info('RESULT fluidlimits.partial ' + samples.map(s => normal.test(s)).join('/'))
	console.info('RESULT fluidlimits.strict ' + samples.map(s => strict.test(s)).join('/'))
	console.info('RESULT fluidlimits.components ' + [extra.get('minecraft:custom_name').string,extra.get('minecraft:repair_cost')].join('/'))
})
```

### What it does

Both filters reject plain water and named lava. Both accept water with just the required name. Only the non-strict filter accepts the extra repair cost.

---
title: "Match item components"
topic_id: core.server.ingredient-data
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-data.example
section: Server scripts
related:
  - core.server.ingredient-and
  - core.server.ingredient-parse
---

Choose the form that fits your script. Run the examples separately.

## Match only the supplied components

**Folder** [`kubejs/server_scripts/`](../../index.md)

### Syntax

`Ingredient.withData(items, components)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `['minecraft:diamond_hoe']` | Item alternatives to match. |
| `components` | `damage` | Components required on the matching stack. |

`Ingredient.withData(base, data, strict)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `base` | `['minecraft:diamond_hoe']` | Base items accepted before checking components. |
| `data` | `damage` | Component data supplied alongside the item or fluid. |
| `strict` | `true` | When enabled, extra components prevent a match. |

`Ingredient.withData(items, components)` tests a component requirement. The second filter adds `true` for strict matching.

### Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const hoe = Item.of('minecraft:diamond_hoe', { 'minecraft:damage': 7 })
	// Set the initial damage value.
	const damage = { 'minecraft:damage': 7 }
	// Check the requested component without strict matching.
	// Ingredients, component requirements.
	const a = Ingredient.withData(['minecraft:diamond_hoe'], damage)
	// Repeat with strict matching enabled.
	// Ingredients, component requirements, strict matching.
	const b = Ingredient.withData(['minecraft:diamond_hoe'], damage, true)
	console.info(
		'ingredient-data ' +
			(a.test(hoe) +
				' ' +
				a.test(Item.of('minecraft:diamond_hoe')) +
				' ' +
				b.test(hoe) +
				' ' +
				b.test(Item.of('minecraft:diamond_hoe')))
	)
})
```

### What it does

The two-argument filter matched a hoe with seven damage points and rejected a fresh hoe. The `true` overload rejected both test stacks.

## Compare component filters

**Folder** [`kubejs/server_scripts/`](../../index.md)

### Syntax

`Ingredient.withData(items, components, strict)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `['minecraft:diamond_hoe']` | Item alternatives to match. |
| `components` | `data` | Components required on the matching stack. |
| `strict` | `false` | When enabled, extra components prevent a match. |

`Ingredient.withData(items, components, strict)` takes the allowed items first and the component map second. Pass `false` for the name check shown here.

### Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial data value.
	const data = { 'minecraft:custom_name': 'Garden Hoe' }
	// Create the item stack used below.
	// Item ID, component values.
	const hoe = Item.of('minecraft:diamond_hoe', data)
	// Check the requested component without strict matching.
	// Ingredients, component requirements, strict matching.
	const a = Ingredient.withData(['minecraft:diamond_hoe'], data, false)
	// Repeat with strict matching enabled.
	// Ingredients, component requirements, strict matching.
	const b = Ingredient.withData(['minecraft:diamond_hoe'], data, true)
	console.info(
		'ingredient-strict ' +
			(a.test(hoe) + ' ' + b.test(hoe) + ' ' + a.test(Item.of('minecraft:diamond_hoe')))
	)
})
```

### What it does

The `false` filter accepted the named hoe and rejected the ordinary one. The `true` filter rejected the named hoe too. Use the first form for this example.

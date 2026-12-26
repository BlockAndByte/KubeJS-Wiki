---
title: "Combine recipe filters"
topic_id: core.server.combine-filters
kind: guide
folders:
  - server_scripts
examples:
  - core.server.combine-filters.example1
---

Look for `combine-filters` in the log.

Save this in `kubejs/server_scripts/combine-filters.js`. Start the server.

## Syntax

`event.countRecipes(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ output: 'minecraft:diamond_hoe', input: 'minecraft:diamond' }` | Limits which entries the call affects. |

Combine conditions in one object to require all of them. Pass an array to accept any of its filters. Use `not` to exclude a match.

## Example

```javascript
// Combine recipe filters.
ServerEvents.recipes(event => {
	// Select only the vanilla diamond hoe.
	const exact = { id: 'minecraft:diamond_hoe' }
	console.info(
		'combine-filters filter ' +
			// Require both the hoe and diamond input.
			event.countRecipes({
				output: 'minecraft:diamond_hoe',
				input: 'minecraft:diamond'
			}) +
			'/' +
			// Try the same output with gold instead.
			event.countRecipes({
				output: 'minecraft:diamond_hoe',
				input: 'minecraft:gold_ingot'
			})
	)
	console.info(
		'combine-filters or ' +
			// Accept either hoe ID.
			event.countRecipes([{ id: 'minecraft:iron_hoe' }, exact])
	)
	console.info(
		'combine-filters negate ' +
			// Exclude the diamond hoe from the two IDs.
			event.countRecipes({ id: /^minecraft:(iron|diamond)_hoe$/, not: exact })
	)
	console.info(
		'combine-filters type ' +
			// Require the ID, type and namespace together.
			event.countRecipes({
				id: 'minecraft:diamond_hoe',
				type: 'minecraft:crafting_shaped',
				mod: 'minecraft'
			})
	)
})
```

## What it does

The diamond input matched the diamond hoe and the gold input failed. The array matched both hoes. Excluding the diamond hoe left only the iron hoe. The last count checks all three conditions on the diamond hoe.

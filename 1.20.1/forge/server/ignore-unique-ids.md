---
title: "Skip a custom recipe ID rule"
topic_id: core.server.ignore-unique-ids
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ignore-unique-ids.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/ignore-unique-ids.js`

## Syntax

`settings.ignoreCustomUniqueRecipeIds`

Set the flag before the first `r.getOrCreateId()` call. The script restores the original setting and naming function in `finally`.

## Example

```javascript
// Skip a custom recipe ID rule.
let generated = []
// Compare two ID strategies while recipes load.
ServerEvents.recipes(event => {
	// Read the common KubeJS settings.
	const settings = Java.loadClass('dev.latvian.mods.kubejs.CommonProperties').get()
	// Save the flag before changing it.
	const prior = settings.ignoreCustomUniqueRecipeIds
	function add(name, ignore) {
		// Build the vanilla planks ID from the wood name.
		const id = 'minecraft:' + name + '_planks'
		// Remove the original recipe to avoid duplicates.
		event.remove({ id: id })
		// Recreate four planks from a matching log.
		const r = event
			// Pass the result and ingredient list.
			.shapeless('4x ' + id, ['#minecraft:' + name + '_logs'])
			.group('planks')
		// Read the schema that supplies the naming function.
		const schema = r.getSchema()
		// Keep the previous function for restoration.
		const old = schema.uniqueIdFunction
		try {
			schema.uniqueId(recipe => 'boards:' + name)
			settings.ignoreCustomUniqueRecipeIds = ignore
			var result = r.getOrCreateId()
			generated.push(result)
			settings.ignoreCustomUniqueRecipeIds = !ignore
			return [
				result.path.includes('boards_' + name),
				result === r.getOrCreateId()
			].join('/')
		} finally {
			settings.ignoreCustomUniqueRecipeIds = prior
			schema.uniqueId(old)
		}
	}
	console.info(
		'strategy ' +
			[
				// Skip a custom recipe ID rule.
				add('birch', false),
				// Skip a custom recipe ID rule.
				add('oak', true),
				settings.ignoreCustomUniqueRecipeIds === prior
			].join(',')
	)
})
// Check the products after loading finishes.
ServerEvents.loaded(event => {
	// Use the server recipe manager for the final lookup.
	const s = event.server
	console.info(
		'products ' +
			generated
				.map(
					id => s.recipeManager.byKey(id).get().getResultItem(s.registryAccess()).id
				)
				.join('/')
	)
})
```

## What it does

With ignoreCustomUniqueRecipeIds disabled, the generated birch recipe path contained boards_birch. Enabling the setting skipped the matching rule for oak. An ID already assigned to a recipe stayed the same when the setting changed.

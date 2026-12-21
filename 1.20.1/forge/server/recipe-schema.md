---
title: "Read the schema of a recipe"
topic_id: core.recipes.recipe-schema
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.recipe-schema.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/recipe-schema.js`

## Syntax

`recipe.getSchema()`

Read the second value on the `meta` line to check for a schema.

## Example

```javascript
// Read the schema of a recipe.
ServerEvents.recipes(event => {
	// Remove the original flint and steel recipe.
	event.remove({ id: 'minecraft:flint_and_steel' })
	// Rebuild it with flint and iron.
	const recipe = event
		// Pass the result and ingredient list.
		.shapeless('minecraft:flint_and_steel', ['minecraft:iron_ingot', 'minecraft:flint'])
		.id('minecraft:flint_and_steel')
	recipe.setGroup('tools')
	// Read all component entries.
	const data = recipe.getAllValueMap()
	// Get the input and output description.
	const view = recipe.getFromToString()
	console.info(
		'meta ' +
			[
				recipe.getOrCreateId(),
				recipe.getSchema() != null,
				recipe.getSerializationTypeFunction() != null,
				recipe.getGroup()
			].join('/')
	)
	console.info(
		'values ' +
			[
				data.containsKey('ingredients'),
				data.containsKey('result'),
				view.includes('flint'),
				view.includes(' -> ')
			].join('/')
	)
})
```

## What it does

The flint and steel recipe had a schema and a serialization function. Its ID stayed `minecraft:flint_and_steel` and its group was `tools`.

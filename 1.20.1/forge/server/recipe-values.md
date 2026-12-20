---
title: "Inspect a recipe's component map"
topic_id: core.recipes.recipe-values
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.recipe-values.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/recipe-values.js`

```javascript
// Inspect a recipe's component map.
ServerEvents.recipes(event => {
	event.remove({ id: 'minecraft:flint_and_steel' })
	const recipe = event
		// Pass the result and ingredient list.
		.shapeless('minecraft:flint_and_steel', ['minecraft:iron_ingot', 'minecraft:flint'])
		.id('minecraft:flint_and_steel')
	recipe.setGroup('tools')
	const data = recipe.getAllValueMap()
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

Calling `recipe.getAllValueMap()` on a shapeless flint-and-steel recipe exposed the ingredients and result keys. The text from `recipe.getFromToString()` included flint and an arrow between inputs and outputs.

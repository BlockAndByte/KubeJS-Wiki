---
title: List the two-argument constructor fields
topic_id: core.server.recipe-constructor-fields
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-constructor-fields.example
section: Server scripts
related:
  - core.server.recipe-keys
  - core.server.recipe-optional-fields
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`schema.constructors().get(2).keys` lists the keys for a call with two arguments. The number selects the argument count.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-constructor-fields ' +
			recipe
				.schema
				.constructors()
				.get(2)
				.keys.toArray()
				.map(k => k.name)
				.join(', ')
	)
})
```

## What it does

The two-argument constructor lists `result` first and `ingredient` second.

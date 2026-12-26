---
title: "Set the group of a shapeless recipe"
topic_id: core.recipes.set-group
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.set-group.example1
---

Save this in `kubejs/server_scripts/set-group.js`. Start the server.

## Syntax

`recipe.setGroup(group)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `group` | `'tools'` | Group whose entries are inspected. |

`event.shapeless(output, ingredients).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:flint_and_steel'` | The item or stack produced by the recipe. |
| `ingredients` | `['minecraft:iron_ingot','minecraft:flint']` | The ingredients to consume. Their order in the grid does not matter. |
| `id` | `'minecraft:flint_and_steel'` | Sets the recipe identifier. |

Pass the group name while recipes are being built. This example uses `tools`.

`.id('minecraft:flint_and_steel')` — Sets the recipe ID.

## Example

```javascript
// Update crafting recipes.
ServerEvents.recipes(event=>{
	// Remove the original flint and steel recipe by ID.
	event.remove({id:'minecraft:flint_and_steel'})
	// Pass the output and ingredient list, then reuse the original recipe ID.
	const recipe=event.shapeless('minecraft:flint_and_steel',['minecraft:iron_ingot','minecraft:flint']).id('minecraft:flint_and_steel')
	// Assign the tools group.
	recipe.setGroup('tools')
})
```

## What it does

The rebuilt flint and steel recipe retained both ingredients and the `tools` group. Calling `setGroup` after loading left existing recipe groups unchanged.

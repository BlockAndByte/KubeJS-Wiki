---
title: "Consume a container"
topic_id: core.recipes.consume-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.consume-ingredient.example1
---

Save this in `kubejs/server_scripts/consume-ingredient.js`. Start the server.

## Syntax

`event.shaped(output, pattern, key).consumeIngredient(filter).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:honey_block'` | The item or stack produced by the recipe. |
| `pattern` | `[ 'HH', 'HH' ]` | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{ H: 'minecraft:honey_bottle' }` | Maps each letter in the pattern to an ingredient. |
| `filter` | `'minecraft:honey_bottle'` | Limits which entries the call affects. |
| `id` | `'kubejs:honey_block'` | Sets the recipe identifier. |

Match the honey bottles to suppress the usual glass bottles.

## Example

```javascript
// Replace the honey block recipe.
ServerEvents.recipes(event => {
	// Remove the vanilla recipe ID.
	event.remove({ id: 'minecraft:honey_block' })
	// Give the result, the square pattern and the honey bottle key.
	event.shaped('minecraft:honey_block', [
		'HH',
		'HH'
	], { H: 'minecraft:honey_bottle' }).consumeIngredient('minecraft:honey_bottle').id('kubejs:honey_block')
})
```

## What it does

Arrange four honey bottles in a square. Taking the honey block left the checked bottle slot empty. The recipe suppresses the glass bottle remainder.

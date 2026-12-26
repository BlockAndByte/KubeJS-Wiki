---
title: "Check ingredient actions on a client"
topic_id: core.server.sync-ingredient-actions
kind: guide
folders:
  - server_scripts
examples:
  - core.server.sync-ingredient-actions.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/sync-ingredient-actions.js`

## Syntax

`event.shaped(output, pattern, key).keepIngredient(filter).consumeIngredient(filter).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_pickaxe'` | Item or stack produced by the recipe. |
| `pattern` | `['DDD', ' S ', ' S ']` | Rows of the crafting grid, starting at the top. |
| `key` | `{ D: 'minecraft:diamond', S: 'minecraft:stick' }` | Maps each pattern letter to an ingredient. |
| `keepIngredient.filter` | `'minecraft:stick'` | Limits which entries the call affects. |
| `consumeIngredient.filter` | `'minecraft:diamond'` | Limits which entries the call affects. |
| `id` | `'minecraft:diamond_pickaxe'` | Sets the recipe identifier. |

Keep the sticks and consume the diamonds. Install this script on the server. The client result below was measured separately.

## Example

```javascript
// Check ingredient actions on a client.
ServerEvents.recipes(event => {
	// Replace the vanilla pickaxe recipe under its original ID.
	event.remove({ id: 'minecraft:diamond_pickaxe' })
	event
		// Pass the result, pattern rows and ingredient key.
		.shaped('minecraft:diamond_pickaxe', ['DDD', ' S ', ' S '], {
			D: 'minecraft:diamond',
			S: 'minecraft:stick'
		})
		.keepIngredient('minecraft:stick')
		.consumeIngredient('minecraft:diamond')
		.id('minecraft:diamond_pickaxe')
})
```

## What it does

The client received both actions in order. The first matched sticks and rejected diamonds. The second matched diamonds.

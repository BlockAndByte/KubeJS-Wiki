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

`recipe.keepIngredient(filter).consumeIngredient(filter)`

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

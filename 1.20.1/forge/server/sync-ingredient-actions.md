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

```javascript
// Check ingredient actions on a client.
ServerEvents.recipes(event => {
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

For the diamond pickaxe recipe, the client received the keep action followed by the consume action. The keep filter matched sticks and rejected diamonds. The consume filter matched diamonds. These results cover transmission of the actions to a separate client. Writing and reading an empty list returned no actions. A list with keep, damage and consume actions retained its slot filter, damage amount and final action type.

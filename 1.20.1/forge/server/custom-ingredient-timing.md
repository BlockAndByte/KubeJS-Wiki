---
title: "Choose when to create a custom ingredient"
topic_id: core.server.custom-ingredient-timing
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.custom-ingredient-timing.example1
  - core.server.custom-ingredient-timing.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

## Syntax

`Ingredient.custom(parent, predicate)`

Build the same count filter in `StartupEvents.init` and `ServerEvents.loaded`. Compare the original filters in `when` and the reconstructed ones in `copy`.

## Examples

`kubejs/startup_scripts/custom-ingredient-timing.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.init(event => {
	// Prepare the startup bindings for this example.
	global.earlyIngredient = Ingredient.custom('minecraft:stick', stack => stack.count > 1)
})
```

`kubejs/server_scripts/custom-ingredient-timing.js`

```javascript
// Choose when to create a custom ingredient.
ServerEvents.loaded(event => {
	// Load the JSON reader.
	const api = Java.loadClass('dev.latvian.mods.kubejs.item.ingredient.IngredientJS')
	// Choose when to create a custom ingredient.
	const late = Ingredient.custom('minecraft:stick', stack => stack.count > 1)
	// Retrieve the startup filter.
	const early = global.earlyIngredient
	// Prepare one stick for the count check.
	const a = Item.of('minecraft:stick')
	// Build a stack from the item and the requested count.
	const b = Item.of('minecraft:stick', 2)
	// Build a stack from the item and the requested count.
	const c = Item.of('minecraft:coal', 2)
	function result(i) {
		return [i.test(a), i.test(b), i.test(c)].join(',')
	}
	console.info('when ' + [result(early), result(late)].join('/'))
	console.info(
		'copy ' +
			[result(api.ofJson(early.toJson())), result(api.ofJson(late.toJson()))].join(
				'/'
			)
	)
})
```

## What it does

A stick ingredient with the predicate `stack => stack.count > 1` accepted two sticks and rejected one in both phases. During the recipe event, a registered count predicate with a stick parent accepted two sticks and rejected both one stick and two pieces of coal. The matching UUID restored the same behavior in the event.

## Issues

> Created in `StartupEvents.init`, it also accepted two coal. Created in `ServerEvents.loaded`, it rejected coal. After an `IngredientJS.ofJson` round trip, the startup copy accepted all three stacks and the later copy rejected all three. Recreate the predicate in the server script instead of passing it through JSON.

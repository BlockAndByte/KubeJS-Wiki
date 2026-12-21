---
title: "Control ingredient matching for a JSON recipe"
topic_id: core.server.json-match-config
kind: guide
folders:
  - server_scripts
examples:
  - core.server.json-match-config.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/json-match-config.js`

## Syntax

`C.matchJsonRecipes`

Set the flag before calling `hasInput` and `hasOutput` on the JSON copy. The `finally` block restores the original setting.

## Example

```javascript
// Control ingredient matching for a JSON recipe.
ServerEvents.recipes(event => {
	// Read the shared configuration.
	const C = Java.loadClass('dev.latvian.mods.kubejs.CommonProperties').get()
	// Load the JSON recipe wrapper.
	const Json = Java.loadClass('dev.latvian.mods.kubejs.recipe.JsonRecipeJS')
	// Control ingredient matching for a JSON recipe.
	event.forEachRecipe({ id: 'minecraft:birch_planks' }, source => {
		// Prepare a separate recipe for matching.
		const r = new Json()
		r.type = event.getRecipeFunction('minecraft:crafting_shapeless')
		r.json = JsonIO.copy(source.json)
		r.id('minecraft:birch_planks')
		// Remember the setting before toggling it.
		const before = C.matchJsonRecipes
		function match(flag) {
			C.matchJsonRecipes = flag
			return [
				r.hasInput('minecraft:birch_log'),
				r.hasOutput('minecraft:birch_planks'),
				r.hasInput('minecraft:oak_log')
			].join('/')
		}
		try {
			console.info(
				'match ' +
					[match(true), match(false), match(true)].join(',')
			)
			console.info(
				'change ' +
					[
						// Supply the input to match and its replacement.
						r.replaceInput('minecraft:birch_log', 'minecraft:oak_log'),
						// Supply the output to match and its replacement.
						r.replaceOutput('minecraft:birch_planks', 'minecraft:oak_planks'),
						r.originalRecipeResult.id
					].join('/')
			)
		} finally {
			C.matchJsonRecipes = before
		}
	})
})
```

## What it does

With matchJsonRecipes enabled, a JsonRecipeJS copy of the birch planks recipe matched the birch log input and plank output. Disabling the option stopped both matches. Turning it back on restored them. This recipe wrapper returned false for both direct replacement calls. Calling deserialize followed by serialize left the same JSON object and its original test value in place.

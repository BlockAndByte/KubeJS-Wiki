---
title: Read the chance of an Ender IO output
topic_id: addon.schema-js.schemajs-output-chance
kind: guide
addon_id: schema-js
folders:
  - server_scripts
examples:
  - addon.schema-js.schemajs-output-chance.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

With Ender IO installed, inspect the chance stored by the SchemaJS output helper.

## Syntax

`output.wrap(context, [item, chance, optional])` takes the recipe context and an array. The diamond hoe has a chance of 0.25 and its optional flag is false.

## Example

```javascript
// Inspect an output without adding a machine recipe.
ServerEvents.recipes(event => {
	// Use the vanilla diamond hoe recipe as a read-only context.
	// Filter, recipe callback.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, recipe => {
		// Prepare the recipe context.
		const Context = Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipeScriptContext$Impl')
		// Get the SchemaJS output helper for Ender IO.
		const output = Java.loadClass('com.benbenlaw.schemajs.kubejs.enderio.OutputItemComponent').OUTPUT_ITEM
		// Set a one-in-four chance for the item.
		// Pass the recipe context, then the item ID, chance and optional flag.
		const result = output.wrap(new Context(recipe), ['minecraft:diamond_hoe', 0.25, false])
		console.info('Output chance ' + result.chance())
	})
})
```

## What it does

The output stores a chance of `0.25`. Passing a single item ID without a chance gave `1` in the same helper. The script leaves the original recipe unchanged.

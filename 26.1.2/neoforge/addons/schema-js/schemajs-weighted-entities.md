---
title: Check default entity weights
topic_id: addon.schema-js.schemajs-weighted-entities
kind: guide
addon_id: schema-js
folders:
  - server_scripts
examples:
  - addon.schema-js.schemajs-weighted-entities.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the weights that SchemaJS assigns to entries in a weighted entity list.

## Syntax

`entities.wrap(context, entries)` takes a recipe context and a list of entity entries. Supply the ID and optional weight for each entry.

## Example

```javascript
// Read weights without spawning entities.
ServerEvents.recipes(event => {
	// Use the vanilla diamond hoe recipe for context.
	// Filter, recipe callback.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, recipe => {
		// Prepare the recipe context.
		const Context = Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipeScriptContext$Impl')
		// Get the SchemaJS weighted list helper.
		const entities = Java.loadClass('com.benbenlaw.schemajs.kubejs.util.WeightedEntityListComponent').ENTITY_LIST
		// Give the pig an explicit weight and leave the cow at its default.
		// Context, input data.
		const entries = entities.wrap(new Context(recipe), [['minecraft:pig', 3], ['minecraft:cow']])
		console.info('Pig and cow weights ' + entries.get(0).weight() + '/' + entries.get(1).weight())
	})
})
```

## What it does

The log reports a weight of 3 for the pig and 1 for the cow. This reads the list without changing the recipe or measuring spawn rates.

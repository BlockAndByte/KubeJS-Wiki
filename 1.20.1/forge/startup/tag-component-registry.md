---
title: "Identify the registry behind a tag key"
topic_id: core.startup.tag-component-registry
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tag-component-registry.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/tag-component-registry.js`

## Syntax

`t.registry().location()`

The script saves the registry IDs in `global.registrySummary` in the same order as the five components in `tags`.

## Example

```javascript
// Identify the registry behind a tag key.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	// Load the component builder class.
	const C = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.RecipeComponent')
	// Select the string component.
	const a = c.anyString()
	// Select the boolean component.
	const b = c.bool()
	// Create an array of strings.
	const arr = a.asArray()
	// Pair strings with booleans.
	const ab = a.and(b)
	// Give the boolean choice higher priority.
	const either = b.or(a)
	console.info(
		'order ' +
			[
				ab.a() === a,
				ab.b() === b,
				either.high() === b,
				either.low() === a,
				arr.emptyArray().length,
				arr.arrayClass() != null,
				C.builder().keys.size()
			].join('/')
	)
	// Read the structured block state settings.
	const state = c.inputBlockState()
	// Compare the text form of the same state.
	const text = c.inputBlockStateString()
	console.info(
		'forms ' +
			[
				state.preferObjectForm(),
				text.preferObjectForm(),
				state.crole() === state.role(),
				c.otherBlock().crole() === c.otherBlock().role(),
				a.predicate() != null
			].join('/')
	)
	// Collect the five tag components in registry order.
	const tags = [c.blockTag(), c.itemTag(), c.fluidTag(), c.entityTypeTag(), c.biomeTag()]
	global.registrySummary =
		tags.map(t => t.registry().location()).join(',') +
		'/' +
		tags.every(t => t.registryType() != null)
})
```

## What it does

The block, item, fluid and entity type tag components reported minecraft:block, minecraft:item, minecraft:fluid and minecraft:entity_type. The biome tag component reported minecraft:worldgen/biome.

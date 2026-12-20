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

```javascript
// Identify the registry behind a tag key.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const C = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.RecipeComponent')
	const a = c.anyString()
	const b = c.bool()
	const arr = a.asArray()
	const ab = a.and(b)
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
	const state = c.inputBlockState()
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
	const tags = [c.blockTag(), c.itemTag(), c.fluidTag(), c.entityTypeTag(), c.biomeTag()]
	global.registrySummary =
		tags.map(t => t.registry().location()).join(',') +
		'/' +
		tags.every(t => t.registryType() != null)
})
```

## What it does

The block, item, fluid and entity type tag components reported minecraft:block, minecraft:item, minecraft:fluid and minecraft:entity_type. The biome tag component reported minecraft:worldgen/biome.

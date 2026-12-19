---
title: "Choose a component from an option"
topic_id: core.startup.dynamic-component
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.dynamic-component.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/dynamic-component.js`

```javascript
// Choose a component from an option.
StartupEvents.recipeSchemaRegistry(event => {
	const Registry = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.schema.RecipeComponentFactoryRegistryEvent'
	)
	const Dynamic = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.schema.DynamicRecipeComponent'
	)
	const T = Java.loadClass('dev.latvian.mods.kubejs.typings.desc.TypeDescJS')
	const c = event.components
	const a = c.anyString()
	const b = c.bool()
	const registry = new Registry(c)
	// Choose a component from an option.
	registry.register('word', a)
	// Choose a component from an option.
	const dynamic = new Dynamic(T.object().add('text', T.BOOLEAN), (cx, scope, args) =>
		args.text ? a : b
	)
	// Choose a component from an option.
	registry.registerDynamic('choose', dynamic)
	console.info(
		'CORE1201 choice ' +
			[
				c.word() === a,
				c.choose({ text: true }) === a,
				c.choose({ text: false }) === b,
				dynamic.desc().build() === '{text: boolean}'
			].join('/') +
			' END'
	)
	// Choose a component from an option.
	event['mapRecipe(java.lang.String,java.lang.String)'](
		'tiles',
		'minecraft:crafting_shaped'
	)
})
```

## What it does

A dynamic component factory received the options as JavaScript properties. Reading args.text selected the string component for true and the boolean component for false. The simple factory always returned the same component.

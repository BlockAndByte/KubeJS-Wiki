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

`kubejs/startup_scripts/dynamic-component.js`

## Syntax

`c.choose({ text: true })`

The `text` option selects the component. The example also registers `word` as a fixed string factory.

## Example

```javascript
// Choose a component from an option.
StartupEvents.recipeSchemaRegistry(event => {
	// Load the factory registration event.
	const Registry = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.schema.RecipeComponentFactoryRegistryEvent'
	)
	// Load the option-based component wrapper.
	const Dynamic = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.schema.DynamicRecipeComponent'
	)
	// Describe the boolean option. 
	const T = Java.loadClass('dev.latvian.mods.kubejs.typings.desc.TypeDescJS')
	// Access the recipe component factories.
	const c = event.components
	// Use strings when text is true.
	const a = c.anyString()
	// Use booleans when text is false.
	const b = c.bool()
	// Register both factories against these components.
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
		'choice ' +
			[
				c.word() === a,
				c.choose({ text: true }) === a,
				c.choose({ text: false }) === b,
				dynamic.desc().build() === '{text: boolean}'
			].join('/')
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

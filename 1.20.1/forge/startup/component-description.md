---
title: "Identify optional keys in a recipe description"
topic_id: core.startup.component-description
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.component-description.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/component-description.js`

## Syntax

`pair.constructorDescription(context)`

Compare `Context.DISPLAY` and `Context.DEFAULT` in `global.shape`.

## Example

```javascript
// Identify optional keys in a recipe description.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const parts = event.components
	// Load the builder for a compound component.
	const Builder = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.component.RecipeComponentBuilder'
	)
	// Load the two description contexts.
	const Context = Java.loadClass('dev.latvian.mods.kubejs.typings.desc.DescriptionContext')
	// Create a required material and an optional label.
	const pair = new Builder(2)
		.add(parts.inputItem().key('material'))
		.add(parts.anyString().key('label').optional('oak'))
	// Read the display description.
	const a = String(pair.constructorDescription(Context.DISPLAY))
	// Read the default description.
	const b = String(pair.constructorDescription(Context.DEFAULT))
	global.shape = [
		a.startsWith('{material: '),
		a.includes(', label?: '),
		b.startsWith('{material: '),
		b.includes(', label?: ')
	].join('/')
})
```

## What it does

Both contexts listed `material` first and marked the optional label as `label?`. The question mark belongs to the description. The key remains `label`.

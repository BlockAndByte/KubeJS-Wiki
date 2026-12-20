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

```javascript
// Identify optional keys in a recipe description.
StartupEvents.recipeSchemaRegistry(event => {
	const parts = event.components
	const Builder = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.component.RecipeComponentBuilder'
	)
	const Context = Java.loadClass('dev.latvian.mods.kubejs.typings.desc.DescriptionContext')
	const pair = new Builder(2)
		.add(parts.inputItem().key('material'))
		.add(parts.anyString().key('label').optional('oak'))
	const a = String(pair.constructorDescription(Context.DISPLAY))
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

Pass DescriptionContext.DISPLAY or DescriptionContext.DEFAULT to constructorDescription on a RecipeComponentBuilder. Both descriptions listed material first and marked the optional label as label?. The question mark belongs to the description. The recipe key remains label. String, array, pair, choice, mapped and custom components all returned a component class, a nonempty type and a constructor description using `DescriptionContext.DEFAULT`. The anyString factory was callable and returned a component whose orSelf method returned that same component.

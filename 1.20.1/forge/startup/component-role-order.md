---
title: "Read the order of combined components"
topic_id: core.startup.component-role-order
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.component-role-order.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/component-role-order.js`

```javascript
// Read the order of combined components.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const C = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.RecipeComponent')
	const a = c.anyString()
	const b = c.bool()
	const arr = a.asArray()
	const ab = a.and(b)
	const either = b.or(a)
	console.info(
		'CORE1201 order ' +
			[
				ab.a() === a,
				ab.b() === b,
				either.high() === b,
				either.low() === a,
				arr.emptyArray().length,
				arr.arrayClass() != null,
				C.builder().keys.size()
			].join('/') +
			' END'
	)
	const state = c.inputBlockState()
	const text = c.inputBlockStateString()
	console.info(
		'CORE1201 forms ' +
			[
				state.preferObjectForm(),
				text.preferObjectForm(),
				state.crole() === state.role(),
				c.otherBlock().crole() === c.otherBlock().role(),
				a.predicate() != null
			].join('/') +
			' END'
	)
	const tags = [c.blockTag(), c.itemTag(), c.fluidTag(), c.entityTypeTag(), c.biomeTag()]
	global.registrySummary =
		tags.map(t => t.registry().location()).join(',') +
		'/' +
		tags.every(t => t.registryType() != null)
})
```

## What it does

A string component combined with a boolean through and() kept the string in a() and the boolean in b(). Combining them in reverse with or() placed the boolean in high() and the string in low().

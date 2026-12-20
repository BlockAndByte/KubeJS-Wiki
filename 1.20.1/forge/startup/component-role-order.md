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

A string component combined with a boolean through and() kept the string in a() and the boolean in b(). Combining them in reverse with or() placed the boolean in high() and the string in low(). Calling `builder()` produced an empty builder. Passing an input key followed by an output key kept both in that order. This also worked on AndRecipeComponent, ArrayRecipeComponent, MappingRecipeComponent, OrRecipeComponent, RecipeComponentBuilder, RecipeComponentWithParent and SimpleMappingRecipeComponent. The AndRecipeComponent constructor retained both components in argument order. OrRecipeComponent treated its first argument as high priority and the second as low priority. Pairing a string, array, pair, choice, mapped value or custom object with a boolean kept the supplied order. Each named key referred to its original component. Two pairs built from the same string and boolean components compared equal and had matching hashes. Reversing the order made them unequal. Choice components followed the same rule. Each role matched exactly one of `isInput()`, `isOutput()` and `isOther()`.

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

`kubejs/startup_scripts/component-role-order.js`

## Syntax

`a.and(b)`

The pair retains the order of the components. Compare it with `b.or(a)`, which assigns the boolean higher priority.

## Example

```javascript
// Read the order of combined components.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	// Load the class that creates an empty builder.
	const C = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.RecipeComponent')
	// Select a string as the first component.
	const a = c.anyString()
	// Select a boolean as the second component.
	const b = c.bool()
	// Wrap the string in an array.
	const arr = a.asArray()
	// Pair the string and boolean in that order.
	const ab = a.and(b)
	// Try the boolean before the string.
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
	// Inspect the block state object form.
	const state = c.inputBlockState()
	// Inspect the string form of a block state.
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
	// Compare the registries used by five tag types.
	const tags = [c.blockTag(), c.itemTag(), c.fluidTag(), c.entityTypeTag(), c.biomeTag()]
	global.registrySummary =
		tags.map(t => t.registry().location()).join(',') +
		'/' +
		tags.every(t => t.registryType() != null)
})
```

## What it does

On the `order` line, the first two checks confirm the string and boolean positions. The next two confirm the boolean has higher priority in the choice. Reversing the order changes how the components compare.

---
title: "Compute an optional recipe value"
topic_id: core.startup.recipe-computed-default
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.recipe-computed-default.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/recipe-computed-default.js`

```javascript
// Compute an optional recipe value.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const a = c.anyString().key('name')
	const b = c
		.anyString()
		.key('computed')
		['optional(dev.latvian.mods.kubejs.recipe.schema.RecipeOptional)'](
			t => 'group_' + t.id.path
		)
		.alwaysWrite()
	const fixed = c
		.anyString()
		.key('constant')
		['optional(java.lang.Object)']('tools')
		.alwaysWrite()
	const d = c.anyString().key('other').defaultOptional()
	const n = event.namespace('audit')
	// Compute an optional recipe value.
	n.registerBasic('defaults', a, b, fixed, d)
	global.defaultSchema = n.get('defaults').schema
	console.info(
		'CORE1201 option ' +
			[
				d['optional()'](),
				a['optional()'](),
				d.includeInAutoConstructors() === false
			].join('/') +
			' END'
	)
})
```

## What it does

The `optional(dev.latvian.mods.kubejs.recipe.schema.RecipeOptional)` overload accepted a function of the recipe type. With `alwaysWrite()`, initializing the values produced `group_defaults` from the type path. The object overload supplied the fixed value `tools`. A key using only `defaultOptional()` stayed empty.

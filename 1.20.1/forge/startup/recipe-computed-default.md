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

`kubejs/startup_scripts/recipe-computed-default.js`

## Syntax

`key['optional(dev.latvian.mods.kubejs.recipe.schema.RecipeOptional)'](callback)`

The callback builds the default from the recipe type. The script registers the schema. The values below come from initializing that schema.

## Example

```javascript
// Compute an optional recipe value.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	// Require the name field.
	const a = c.anyString().key('name')
	// Compute the group name from the recipe type path.
	const b = c
		.anyString()
		.key('computed')
		['optional(dev.latvian.mods.kubejs.recipe.schema.RecipeOptional)'](
			t => 'group_' + t.id.path
		)
		.alwaysWrite()
	// Use tools as the fixed default.
	const fixed = c
		.anyString()
		.key('constant')
		['optional(java.lang.Object)']('tools')
		.alwaysWrite()
	// Leave the final optional field without a value.
	const d = c.anyString().key('other').defaultOptional()
	// Register the defaults example in its own namespace.
	const n = event.namespace('audit')
	// Compute an optional recipe value.
	n.registerBasic('defaults', a, b, fixed, d)
	global.defaultSchema = n.get('defaults').schema
	console.info(
		'option ' +
			[
				d['optional()'](),
				a['optional()'](),
				d.includeInAutoConstructors() === false
			].join('/')
	)
})
```

## What it does

The `optional(dev.latvian.mods.kubejs.recipe.schema.RecipeOptional)` overload accepted a function of the recipe type. With `alwaysWrite()`, initializing the values produced `group_defaults` from the type path. The object overload supplied the fixed value `tools`. A key using only `defaultOptional()` stayed empty.

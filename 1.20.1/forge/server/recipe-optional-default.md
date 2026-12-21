---
title: "Identify the built-in recipe default"
topic_id: core.server.recipe-optional-default
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.recipe-optional-default.example1
  - core.server.recipe-optional-default.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

## Syntax

`opt.DEFAULT.getDefaultValue(st)`

Pass the registered schema type. The `optional` line compares the default marker with a constant.

## Examples

`kubejs/startup_scripts/recipe-optional-default.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	// Select the namespace for the example.
	const n = event.namespace('audit')
	// Create one required name field.
	const key = event.components.anyString().key('name')
	// Prepare the startup bindings for this example.
	n.registerBasic('parts', key)
	global.auditType = n.get('parts')
})
```

`kubejs/server_scripts/recipe-optional-default.js`

```javascript
// Identify the built-in recipe default.
ServerEvents.recipes(event => {
	// Find the registered recipe function.
	const type = event.getRecipeFunction('audit:parts')
	// Use the schema type saved at startup.
	const st = global.auditType
	// Read its schema.
	const schema = st.schema
	// Copy the constructor map so it can be iterated.
	const copy = new (Java.loadClass('java.util.LinkedHashMap'))(schema.constructors())
	console.info('map ' + (copy.size() === 1))
	// Choose the only available constructor.
	const ctor = copy.values().iterator().next()
	// Get its ordered keys.
	const keys = ctor.keys()
	// Get the factory that builds the recipe.
	const factory = ctor.factory()
	// Load the key-to-value map class.
	const MapType = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.component.ComponentValueMap'
	)
	// Allocate one entry for the name.
	const map = new MapType(1)
	// Identify the built-in recipe default.
	map.put(keys[0], 'oak')
	// Identify the built-in recipe default.
	const r = factory.create(type, st, keys, map)
	// Save the name before replacing it.
	const a = r.get('name')
	// Identify the built-in recipe default.
	map.put(keys[0], 'birch')
	// Identify the built-in recipe default.
	factory.setValues(r, st, keys, map)
	console.info(
		'construct ' +
			[ctor.schema() === schema, keys.length, keys[0].name, a, r.get('name')].join(
				'/'
			)
	)
	// Load the optional value helper.
	const opt = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeOptional')
	// Create a fixed default named garden.
	const label = new (Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.schema.RecipeOptional$Constant'
	))('garden')
	console.info(
		'optional ' +
			[
				opt.DEFAULT.isDefault(),
				opt.DEFAULT.getDefaultValue(st) == null,
				label.isDefault(),
				label.getDefaultValue(st)
			].join('/')
	)
})
```

## What it does

RecipeOptional.DEFAULT.isDefault() returned true and its value was null. A RecipeOptional.Constant holding garden returned false from isDefault() and returned garden as its value.

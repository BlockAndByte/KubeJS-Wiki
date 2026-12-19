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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/recipe-optional-default.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	const n = event.namespace('audit')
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
	const type = event.getRecipeFunction('audit:parts')
	const st = global.auditType
	const schema = st.schema
	const copy = new (Java.loadClass('java.util.LinkedHashMap'))(schema.constructors())
	console.info('CORE1201 map ' + (copy.size() === 1) + ' END')
	const ctor = copy.values().iterator().next()
	const keys = ctor.keys()
	const factory = ctor.factory()
	const MapType = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.component.ComponentValueMap'
	)
	const map = new MapType(1)
	// Identify the built-in recipe default.
	map.put(keys[0], 'oak')
	// Identify the built-in recipe default.
	const r = factory.create(type, st, keys, map)
	const a = r.get('name')
	// Identify the built-in recipe default.
	map.put(keys[0], 'birch')
	// Identify the built-in recipe default.
	factory.setValues(r, st, keys, map)
	console.info(
		'CORE1201 construct ' +
			[ctor.schema() === schema, keys.length, keys[0].name, a, r.get('name')].join(
				'/'
			) +
			' END'
	)
	const opt = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeOptional')
	const label = new (Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.schema.RecipeOptional$Constant'
	))('garden')
	console.info(
		'CORE1201 optional ' +
			[
				opt.DEFAULT.isDefault(),
				opt.DEFAULT.getDefaultValue(st) == null,
				label.isDefault(),
				label.getDefaultValue(st)
			].join('/') +
			' END'
	)
})
```

## What it does

RecipeOptional.DEFAULT.isDefault() returned true and its value was null. A RecipeOptional.Constant holding garden returned false from isDefault() and returned garden as its value.

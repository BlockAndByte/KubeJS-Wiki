---
title: "Read a recipe constructor and change its values"
topic_id: core.server.schema-factory-values
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.schema-factory-values.example1
  - core.server.schema-factory-values.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/schema-factory-values.js`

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

`kubejs/server_scripts/schema-factory-values.js`

```javascript
// Read a recipe constructor and change its values.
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
	// Read a recipe constructor and change its values.
	map.put(keys[0], 'oak')
	// Read a recipe constructor and change its values.
	const r = factory.create(type, st, keys, map)
	const a = r.get('name')
	// Read a recipe constructor and change its values.
	map.put(keys[0], 'birch')
	// Read a recipe constructor and change its values.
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

Copy schema.constructors() into a java.util.LinkedHashMap and iterate its values. The one-key constructor returned its schema and key. Its factory created a recipe with the name oak. Calling setValues with a changed map replaced that value with birch. A copy of the vanilla shapeless constructor with the same keys, schema and factory compared equal to the original. Supplying a different factory made the comparison fail.

## Issues

Calling `schema.constructors().get(1)` directly raised a Java type error. Copy the map before inspecting the entries.

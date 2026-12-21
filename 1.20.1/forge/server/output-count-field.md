---
title: "Store the output count beside the item ID"
topic_id: core.server.output-count-field
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.output-count-field.example1
  - core.server.output-count-field.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

## Syntax

`event.components.outputItemIdWithCount()`

Use a result key with a separate count. The server example compares JSON input, map input and an omitted count.

## Examples

`kubejs/startup_scripts/output-count-field.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	global.partCount = event.components.outputItemIdWithCount()
})
```

`kubejs/server_scripts/output-count-field.js`

```javascript
// Store the output count beside the item ID.
ServerEvents.recipes(event => {
	// Store the output count beside the item ID.
	event.forEachRecipe({ id: 'minecraft:birch_planks' }, r => {
		// Load the component value holder.
		const Holder = Java.loadClass(
			'dev.latvian.mods.kubejs.recipe.component.RecipeComponentValue'
		)
		// Load the Gson parser for reading and writing JSON.
		const Parser = Java.loadClass('com.google.gson.JsonParser')
		// Use the output component selected at startup.
		const c = global.partCount
		// Store the output count beside the item ID.
		const h = new Holder(c.key('result'), 0)
		// Parse a four-plank result.
		const json = Parser.parseString(
			'{"result":"minecraft:birch_planks","count":4}'
		).asJsonObject
		// Store the output count beside the item ID.
		c.readFromJson(r, h, json)
		function output() {
			// Start each write with an empty JSON object.
			const out = Parser.parseString('{}').asJsonObject
			// Store the output count beside the item ID.
			c.writeToJson(r, h, out)
			return out.get('result').asString + ':' + out.get('count').asInt
		}
		// Record the value read from JSON.
		const a = output()
		// Store the output count beside the item ID.
		c.readFromMap(r, h, { result: 'minecraft:stick', count: 4 })
		// Record the value read from the stick map.
		const b = output()
		// Store the output count beside the item ID.
		c.readFromMap(r, h, { result: 'minecraft:diamond_hoe' })
		console.info('count ' + [a, b, output()].join('/'))
	})
})
```

## What it does

The outputItemIdWithCount component reads and writes separate result and count fields. It retained a count of four from JSON and from a map. When the map omitted count for a diamond hoe, the component wrote one.

---
title: "Reuse the original component key"
topic_id: core.server.recipe-component-key-identity
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.recipe-component-key-identity.example1
  - core.server.recipe-component-key-identity.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

## Syntax

`map.get(k)`

Use the same key object you passed to the builder. Compare it with another key carrying the same name.

## Examples

`kubejs/startup_scripts/recipe-component-key-identity.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the string key factory.
	const c = event.components
	// Load the component builder.
	const C = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.RecipeComponent')
	global.labelKey = c.anyString().key('label')
	global.otherKey = c.anyString().key('label')
	// Prepare the startup bindings for this example.
	global.labels = C.builder(global.labelKey, c.anyString().key('group'))
})
```

`kubejs/server_scripts/recipe-component-key-identity.js`

```javascript
// Reuse the original component key.
ServerEvents.recipes(event => {
	// Reuse the original component key.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, r => {
		// Reuse the builder from startup.
		const b = global.labels
		// Reuse the original component key.
		const map = b.read(r, { label: 'tools', group: 'garden' })
		// Keep the original label key.
		const k = global.labelKey
		// Select a second label key with the same spelling.
		const alt = global.otherKey
		// Copy the entries so they can be counted.
		const entries = new (Java.loadClass('java.util.ArrayList'))(map.entrySet())
		console.info(
			'names ' +
				[
					entries.size(),
					map.get(k),
					// Reuse the original component key.
					map.getOrDefault(alt, 'absent'),
					map.getHolder(k).index,
					map.getHolder(alt) == null
				].join('/')
		)
		let blocked = false
		try {
			// Reuse the original component key.
			map.put(alt, 'bad')
		} catch (err) {
			blocked = String(err).includes('not in this map')
		}
		// Reuse the original component key.
		const previous = map.put(k, 'tools2')
		// Reuse the original component key.
		const json = JSON.parse(String(b.write(r, map)))
		console.info(
			'write ' + [blocked, previous, json.label, json.group].join('/')
		)
	})
})
```

## What it does

Keep the key returned by the component builder. A new key named `label` missed the lookup and could not replace the original. Using the original key returned the previous label and changed the serialized label while preserving the group.

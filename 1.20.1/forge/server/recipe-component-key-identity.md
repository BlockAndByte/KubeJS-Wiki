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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/recipe-component-key-identity.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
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
		const b = global.labels
		// Reuse the original component key.
		const map = b.read(r, { label: 'tools', group: 'garden' })
		const k = global.labelKey
		const alt = global.otherKey
		const entries = new (Java.loadClass('java.util.ArrayList'))(map.entrySet())
		console.info(
			'CORE1201 names ' +
				[
					entries.size(),
					map.get(k),
					// Reuse the original component key.
					map.getOrDefault(alt, 'absent'),
					map.getHolder(k).index,
					map.getHolder(alt) == null
				].join('/') +
				' END'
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
			'CORE1201 write ' + [blocked, previous, json.label, json.group].join('/') + ' END'
		)
	})
})
```

## What it does

Keep the key returned by the component builder. A new key named `label` missed the lookup and could not replace the original. Using the original key returned the previous label and changed the serialized label while preserving the group.

---
title: "Complete a Minecraft ID"
topic_id: core.server.id-defaults
kind: guide
folders:
  - server_scripts
examples:
  - core.server.id-defaults.example1
---

Look for `id-defaults` in the log.

Save this in `kubejs/server_scripts/id-defaults.js`. Start the server.

## Syntax

`Helpers.getID(value)` converts the supplied value to an ID. Compare an unqualified name with null.

## Example

```javascript
// Complete a Minecraft ID.
ServerEvents.loaded(event => {
	// Load the ID helpers.
	const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	// Use a path with a slash and hyphen.
	const key = 'minecraft:tools/diamond-hoe'
	console.info(
		'id-defaults parts ' +
			[
				Helpers.getID('stick'),
				Helpers.getID(null),
				Helpers.getNamespace('forge:ores'),
				Helpers.getNamespace('stone'),
				Helpers.getPath(key),
				Helpers.getPath('')
			].join('/')
	)
})
```

## What it does

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.getID('stick')` gives `minecraft:stick`. A null value gives `minecraft:air`.

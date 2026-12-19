---
title: "Split a resource location"
topic_id: core.server.id-parts
kind: guide
folders:
  - server_scripts
examples:
  - core.server.id-parts.example1
---

Look for `CORE1201 id-parts` in the log.

Save this in `kubejs/server_scripts/id-parts.js`. Start the server.

```javascript
// Split a resource location.
ServerEvents.loaded(event => {
	const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const key = 'minecraft:tools/diamond-hoe'
	console.info(
		'CORE1201 id-parts parts ' +
			[
				Helpers.getID('stick'),
				Helpers.getID(null),
				Helpers.getNamespace('forge:ores'),
				Helpers.getNamespace('stone'),
				Helpers.getPath(key),
				Helpers.getPath('')
			].join('/') +
			' END'
	)
})
```

## What it does

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.getNamespace('forge:ores')` returns `forge`. A bare name defaults to `minecraft`. `Helpers.getPath('minecraft:tools/diamond-hoe')` preserves the full path `tools/diamond-hoe`.
